
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get(
  "SUPABASE_SERVICE_ROLE_KEY",
)!;
const GNEWS_API_KEY = Deno.env.get("GNEWS_API_KEY")!;
const NEWS_SYNC_CRON_SECRET = Deno.env.get("NEWS_SYNC_CRON_SECRET")!;

const GNEWS_ENDPOINT = "https://gnews.io/api/v4/search";
const MAX_REGIONAL_QUERIES = 15;
const ARTICLES_PER_QUERY = 10;

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);

type ProfileLocation = {
  city: string | null;
  state: string | null;
  country: string | null;
  country_code: string | null;
};

type GNewsArticle = {
  title: string;
  description?: string | null;
  content?: string | null;
  url: string;
  image?: string | null;
  publishedAt?: string;
  source?: {
    name?: string;
    url?: string;
  };
};

type ArticleRecord = {
  title: string;
  description: string | null;
  content: string | null;
  category: string;
  provider: string;
  external_id: string;
  source_name: string | null;
  source_url: string | null;
  source_country: string | null;
  author_name: string | null;
  cover_image: string | null;
  location_tags: string[];
  country_code: string | null;
  state_name: string | null;
  city_name: string | null;
  geographic_scope: string;
  read_time: number;
  relevance_score: number;
  is_featured: boolean;
  is_published: boolean;
  published_at: string | null;
  last_synced_at: string;
  updated_at: string;
};

const GLOBAL_QUERY =
  '(pharmaceutical OR pharmacy OR medicines OR drug OR healthcare OR biotechnology)';

function clean(value: string | null | undefined): string | null {
  const result = value?.trim();
  return result ? result : null;
}

function classifyCategory(article: GNewsArticle): string {
  const text = `${article.title} ${article.description ?? ""}`.toLowerCase();

  if (
    /cdsco|fda|regulation|regulatory|drug approval|drug ban|recall|compliance|patent law/.test(text)
  ) {
    return "Regulatory";
  }

  if (
    /clinical trial|clinical research|research study|scientific study|journal|discovery|biotechnology/.test(text)
  ) {
    return "Research";
  }

  if (
    /job opening|hiring|recruitment|career|employment|pharmacist vacancy/.test(text)
  ) {
    return "Careers";
  }

  if (
    /university|college|education|course|training|scholarship|student/.test(text)
  ) {
    return "Education";
  }

  return "Industry";
}

async function createExternalId(url: string): Promise<string> {
  const data = new TextEncoder().encode(url);
  const hash = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function buildRegionalQuery(location: ProfileLocation): string | null {
  const parts = [
    clean(location.city),
    clean(location.state),
    clean(location.country),
  ].filter((value): value is string => Boolean(value));

  if (parts.length === 0) return null;

  const uniqueParts = [...new Set(parts)];
  const locationTerm = uniqueParts.map((part) => `"${part}"`).join(" OR ");

  return `(${GLOBAL_QUERY}) AND (${locationTerm})`;
}

function getScope(location: ProfileLocation): string {
  if (clean(location.city)) return "city";
  if (clean(location.state)) return "state";
  if (clean(location.country)) return "country";
  return "global";
}

async function fetchGNews(query: string): Promise<GNewsArticle[]> {
  const params = new URLSearchParams({
    q: query,
    lang: "en",
    max: String(ARTICLES_PER_QUERY),
    sortby: "publishedAt",
    apikey: GNEWS_API_KEY,
  });

  const response = await fetch(`${GNEWS_ENDPOINT}?${params.toString()}`);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `GNews request failed (${response.status}): ${errorText}`,
    );
  }

  const result = await response.json();

  return Array.isArray(result.articles) ? result.articles : [];
}

async function fetchProfiles(): Promise<ProfileLocation[]> {
  const { data, error } = await supabase
    .from("profiles")
    .select("city,state,country,country_code")
    .not("country", "is", null);

  if (error) {
    throw new Error(`Could not load profile locations: ${error.message}`);
  }

  return (data ?? []) as ProfileLocation[];
}

function makeRegionalTargets(
  profiles: ProfileLocation[],
): ProfileLocation[] {
  const unique = new Map<string, ProfileLocation>();

  for (const profile of profiles) {
    const query = buildRegionalQuery(profile);
    if (!query) continue;

    const key = [
      clean(profile.city)?.toLowerCase() ?? "",
      clean(profile.state)?.toLowerCase() ?? "",
      clean(profile.country)?.toLowerCase() ?? "",
    ].join("|");

    if (!unique.has(key)) {
      unique.set(key, profile);
    }
  }

  return Array.from(unique.values()).slice(0, MAX_REGIONAL_QUERIES);
}

async function syncNews(): Promise<{
  fetched: number;
  saved: number;
  regionalQueries: number;
}> {
  const now = new Date().toISOString();

  const profiles = await fetchProfiles();
  const regionalTargets = makeRegionalTargets(profiles);

  const queries: {
    query: string;
    location: ProfileLocation | null;
    scope: string;
  }[] = [
    {
      query: GLOBAL_QUERY,
      location: null,
      scope: "global",
    },
  ];

  for (const location of regionalTargets) {
    const query = buildRegionalQuery(location);

    if (query) {
      queries.push({
        query,
        location,
        scope: getScope(location),
      });
    }
  }

  // Merge repeated articles returned by multiple searches.
  const articles = new Map<string, ArticleRecord>();

  let fetched = 0;

  for (const item of queries) {
    const results = await fetchGNews(item.query);
    fetched += results.length;

    for (const article of results) {
      if (!article.url || !article.title) continue;

      const externalId = await createExternalId(article.url);
      const existing = articles.get(externalId);

      const location = item.location;
      const tags = new Set(existing?.location_tags ?? []);

      if (location) {
        if (location.city) tags.add(location.city);
        if (location.state) tags.add(location.state);
        if (location.country) tags.add(location.country);
      }

      const record: ArticleRecord = {
        title: article.title,
        description: article.description ?? null,
        content: article.content ?? null,
        category: classifyCategory(article),
        provider: "gnews",
        external_id: externalId,
        source_name: article.source?.name ?? null,
        source_url: article.source?.url ?? null,
        source_country: null,
        author_name: null,
        cover_image: article.image ?? null,
        location_tags: Array.from(tags),
        country_code:
          location?.country_code?.toLowerCase() ??
          existing?.country_code ??
          null,
        state_name: location?.state ?? existing?.state_name ?? null,
        city_name: location?.city ?? existing?.city_name ?? null,
        geographic_scope:
          existing?.geographic_scope === "global"
            ? "global"
            : item.scope,
        read_time: 5,
        relevance_score: 0,
        is_featured: false,
        is_published: true,
        published_at: article.publishedAt ?? null,
        last_synced_at: now,
        updated_at: now,
      };

      if (existing) {
        record.location_tags = Array.from(
          new Set([...existing.location_tags, ...record.location_tags]),
        );

        record.city_name = record.city_name ?? existing.city_name;
        record.state_name = record.state_name ?? existing.state_name;
        record.country_code = record.country_code ?? existing.country_code;

        if (existing.geographic_scope === "global") {
          record.geographic_scope = "global";
        }
      }

      articles.set(externalId, record);
    }
  }

  const records = Array.from(articles.values());

  if (records.length === 0) {
    return {
      fetched,
      saved: 0,
      regionalQueries: regionalTargets.length,
    };
  }

  const { error } = await supabase
    .from("news_articles")
    .upsert(records, {
      onConflict: "provider,external_id",
    });

  if (error) {
    throw new Error(`Could not save news articles: ${error.message}`);
  }

  return {
    fetched,
    saved: records.length,
    regionalQueries: regionalTargets.length,
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "authorization, x-client-info, apikey, content-type, x-cron-secret",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
    });
  }

  if (req.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405 },
    );
  }

  const suppliedSecret = req.headers.get("x-cron-secret");

  if (
    !NEWS_SYNC_CRON_SECRET ||
    suppliedSecret !== NEWS_SYNC_CRON_SECRET
  ) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const result = await syncNews();

    return Response.json({
      success: true,
      message: "PharmaLink News synchronization completed.",
      ...result,
      syncedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("PharmaLink News sync error:", error);

    return Response.json(
      {
        success: false,
        error: error instanceof Error
          ? error.message
          : "Unknown synchronization error",
      },
      { status: 500 },
    );
  }
});
