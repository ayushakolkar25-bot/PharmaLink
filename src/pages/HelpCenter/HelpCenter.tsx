
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ChevronDown,
  Lightbulb,
  ShieldCheck,
  Banknote,
  UserRound,
  UserRoundPlus,
  BriefcaseBusiness,
  MessageCircle,
  LockKeyhole,
  Activity,
  ArrowRight,
  CircleHelp,
  X,
  //FileText,
  Mail,
} from "lucide-react";

//const BLUE = "#0876b5";
//const NAVY = "#172b39";

type Article = {
  title: string;
  category: string;
  description: string;
  content: string;
};

const topics = [
  { name: "Basics", icon: Lightbulb },
  { name: "Data and Privacy", icon: ShieldCheck },
  { name: "Subscription Billing", icon: Banknote },
  { name: "Your Profile", icon: UserRound },
  { name: "Connections", icon: UserRoundPlus },
  { name: "Jobs and Internships", icon: BriefcaseBusiness },
];

const articles: Article[] = [
  {
    title: "Manage your email notifications",
    category: "Basics",
    description:
      "Understand how PharmaLink notifications keep you informed about activity on your account.",
    content:
      "PharmaLink may provide notifications about account activity, professional connections, community discussions, jobs, and other platform updates. Review your account settings to manage available notification preferences. Only use contact information that you control, and keep your email address up to date.",
  },
  {
    title: "Protect your personal information",
    category: "Data and Privacy",
    description:
      "Learn how to make informed decisions about the information you share.",
    content:
      "Review your profile before publishing personal or professional information. Avoid posting passwords, financial details, confidential business information, or identifiable patient information. Read the PharmaLink Privacy Policy to understand how personal information is handled.",
  },
  {
    title: "Understand subscriptions and billing",
    category: "Subscription Billing",
    description:
      "Find information about paid features, charges, and subscription questions.",
    content:
      "If PharmaLink offers a paid subscription or premium feature, review its pricing, billing frequency, renewal terms, and cancellation conditions before purchasing. Keep relevant transaction records and contact support if you believe a charge is incorrect.",
  },
  {
    title: "Update your professional profile",
    category: "Your Profile",
    description:
      "Keep your education, experience, skills, and professional interests current.",
    content:
      "Open your profile and use the available editing controls to update your headline, education, experience, skills, and professional interests. Use accurate information and only list qualifications or registrations you actually hold.",
  },
  {
    title: "Connect with other pharmacy professionals",
    category: "Connections",
    description:
      "Build a professional network with students, pharmacists, researchers, and educators.",
    content:
      "Find professionals whose interests align with yours and send a relevant connection request. Keep messages respectful, explain why you would like to connect, and respect other members' communication preferences.",
  },
  {
    title: "Find jobs and internships",
    category: "Jobs and Internships",
    description:
      "Explore career opportunities across pharmacy and healthcare.",
    content:
      "Browse available job and internship listings, read eligibility criteria carefully, and follow the application instructions provided by the employer. Verify opportunities before sharing sensitive information or paying any requested fees.",
  },
  {
    title: "Reset your password",
    category: "Account Access",
    description:
      "Steps to take if you cannot sign in to your PharmaLink account.",
    content:
      "Use the password recovery option on the sign-in page if it is available. Follow the instructions sent to your registered email address. Choose a strong, unique password and never share your password or verification codes with another person.",
  },
  {
    title: "Report inappropriate content",
    category: "Safety and Community",
    description:
      "Help maintain a safe and professional pharmaceutical community.",
    content:
      "If you encounter harassment, impersonation, misleading information, spam, or other inappropriate content, use the available reporting controls or contact PharmaLink support. Include enough context to identify the concern, but avoid sharing unnecessary sensitive information.",
  },
];

const shortcuts = [
  { title: "Update your email address", query: "email notifications" },
  { title: "Manage your account", query: "account access" },
  { title: "Reset your password", query: "reset your password" },
  { title: "Update your profile", query: "professional profile" },
  { title: "Explore job opportunities", query: "jobs and internships" },
  { title: "Report a problem", query: "inappropriate content" },
];

function Footer() {
  return (
    <footer className="border-t border-[#e7e7e7] bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/" className="flex items-center gap-1.5 font-bold text-[#26343c]">
            <span className="grid h-5 w-5 place-items-center rounded-sm bg-[#007653] text-[10px] font-extrabold text-white">
              P
            </span>
            PharmaLink
          </Link>
          <Link to="/contact" className="text-[#53636d] hover:text-[#0876b5]">
            Contact us
          </Link>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[#53636d]">
          <Link to="/about" className="hover:text-[#0876b5]">About</Link>
          <Link to="/accessibility" className="hover:text-[#0876b5]">Accessibility</Link>
          <Link to="/user-agreement" className="hover:text-[#0876b5]">User Agreement</Link>
          <Link to="/privacy-policy" className="hover:text-[#0876b5]">Privacy</Link>
          <Link to="/community-guidelines" className="hover:text-[#0876b5]">Community Guidelines</Link>
        </div>
      </div>

      <div className="bg-[#f5f5f5] px-5 py-3 text-[10px] text-[#66747c] sm:px-8">
        <div className="mx-auto max-w-[1440px]">
          © 2026 PharmaLink Corporation
        </div>
      </div>
    </footer>
  );
}

export default function HelpCenter() {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All topics");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [product, setProduct] = useState("PharmaLink");
  const [showAllTopics, setShowAllTopics] = useState(false);

  const filteredArticles = useMemo(() => {
    const search = query.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesTopic =
        selectedTopic === "All topics" ||
        article.category === selectedTopic;

      const matchesSearch =
        !search ||
        article.title.toLowerCase().includes(search) ||
        article.category.toLowerCase().includes(search) ||
        article.description.toLowerCase().includes(search) ||
        article.content.toLowerCase().includes(search);

      return matchesTopic && matchesSearch;
    });
  }, [query, selectedTopic]);

  function searchFor(value: string) {
    setQuery(value);
    setSelectedTopic("All topics");
    setActiveArticle(null);
    document.getElementById("help-search")?.focus();
  }

  return (
    <div className="min-h-screen bg-white font-sans text-[#252525]">
      {/* BLUE HELP HEADER */}
      <header className="bg-[#0876ad] text-white">
        <div className="border-b border-white/10">
          <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
            <Link to="/help" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-sm bg-white text-[#0876ad]">
                <span className="text-[23px] font-extrabold leading-none">P</span>
              </span>
              <span className="text-xl font-semibold tracking-tight">Help</span>
              <span className="hidden text-xs text-white/70 sm:inline">
                PharmaLink Support
              </span>
            </Link>

            <Link
              to="/profile"
              aria-label="Your profile"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/50 bg-[#d7e9de] text-sm font-bold text-[#14543e] hover:bg-white"
            >
              P
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-7">
          <h1 className="text-[25px] font-normal tracking-[-0.025em] sm:text-[28px]">
            Hi, welcome to PharmaLink Support.
          </h1>

          <p className="mt-2 text-sm text-white/80">
            Find answers and get help with your professional network.
          </p>

          <form
            className="mt-5 flex max-w-[620px] overflow-hidden rounded-sm bg-white text-[#333] shadow-sm"
            onSubmit={(event) => {
              event.preventDefault();
              setActiveArticle(null);
              document.getElementById("help-results")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            <label className="relative flex shrink-0 items-center border-r border-[#dedede]">
              <span className="sr-only">Choose a help category</span>
              <select
                value={product}
                onChange={(event) => setProduct(event.target.value)}
                className="h-[42px] max-w-[120px] cursor-pointer appearance-none bg-white py-2 pl-3 pr-7 text-xs font-semibold outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0876ad]"
              >
                <option>PharmaLink</option>
                <option>Jobs</option>
                <option>Research</option>
                <option>Communities</option>
                <option>Account</option>
              </select>
              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-2"
              />
            </label>

            <label className="min-w-0 flex-1">
              <span className="sr-only">Search help articles</span>
              <input
                id="help-search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveArticle(null);
                }}
                placeholder="How can we help?"
                className="h-[42px] w-full min-w-0 px-4 text-sm outline-none placeholder:text-[#777] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0876ad]"
              />
            </label>

            <button
              type="submit"
              aria-label="Search help articles"
              className="grid h-[42px] w-10 shrink-0 place-items-center border-l border-[#e3e3e3] text-[#5c6770] hover:bg-[#f1f7fa] focus-visible:outline-2 focus-visible:outline-[#0876ad]"
            >
              <Search size={17} />
            </button>
          </form>
        </div>
      </header>

      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1fr)_355px]">
        <main className="min-w-0 px-5 py-7 sm:px-8 sm:py-8">
          {/* SHORTCUTS */}
          <section>
            <h2 className="text-base font-semibold">PharmaLink shortcuts</h2>

            <div className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {shortcuts.map((shortcut) => (
                <button
                  key={shortcut.title}
                  type="button"
                  onClick={() => searchFor(shortcut.query)}
                  className="w-fit text-left text-[13px] font-medium text-[#0876bd] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876bd]"
                >
                  {shortcut.title}
                </button>
              ))}
            </div>
          </section>

          {/* TOPIC CARDS */}
          <section className="mt-12">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold">Recommended topics</h2>
              <button
                type="button"
                onClick={() => {
                  setShowAllTopics((value) => !value);
                  setSelectedTopic("All topics");
                }}
                className="text-xs font-medium text-[#0876bd] hover:underline"
              >
                {showAllTopics ? "Show less" : "View all"}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {(showAllTopics
                ? [...topics, { name: "Account Access", icon: LockKeyhole }, { name: "Safety and Community", icon: ShieldCheck }]
                : topics
              ).map((topic) => {
                const Icon = topic.icon;
                const selected = selectedTopic === topic.name;

                return (
                  <button
                    type="button"
                    key={topic.name}
                    onClick={() => {
                      setSelectedTopic(selected ? "All topics" : topic.name);
                      setQuery("");
                      setActiveArticle(null);
                    }}
                    aria-pressed={selected}
                    className={`flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-sm border px-2 py-4 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876bd] ${
                      selected
                        ? "border-[#0876bd] bg-[#eff8fc]"
                        : "border-[#dedede] bg-white hover:border-[#91c6e2] hover:bg-[#fbfdfe]"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.8} className="text-[#0876bd]" />
                    <span className="text-center text-xs font-medium text-[#0876bd]">
                      {topic.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ARTICLE RESULTS */}
          <section id="help-results" className="mt-12 scroll-mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold">
                {query
                  ? "Search results"
                  : selectedTopic === "All topics"
                    ? "Suggested articles"
                    : selectedTopic}
              </h2>

              {(query || selectedTopic !== "All topics") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedTopic("All topics");
                    setActiveArticle(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[#0876bd] hover:underline"
                >
                  <X size={13} /> Clear filters
                </button>
              )}
            </div>

            {activeArticle ? (
              <article className="mt-5 rounded-md border border-[#e1e5e7] p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="mb-5 text-xs font-medium text-[#0876bd] hover:underline"
                >
                  ← Back to articles
                </button>

                <p className="text-[11px] text-[#74818a]">
                  {activeArticle.category}
                </p>
                <h3 className="mt-2 text-xl font-medium">{activeArticle.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#414b51]">
                  {activeArticle.content}
                </p>

                <div className="mt-6 rounded-sm bg-[#eaf7f8] p-4">
                  <p className="text-sm font-semibold">Still need help?</p>
                  <p className="mt-1 text-xs leading-5 text-[#53636d]">
                    Contact our team if you cannot find the information you need.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#0876bd] hover:underline"
                  >
                    Contact PharmaLink <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ) : filteredArticles.length > 0 ? (
              <div className="mt-4 divide-y divide-[#eeeeee]">
                {filteredArticles.map((article) => (
                  <article key={article.title} className="py-4">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="text-left text-[13px] font-semibold text-[#0876bd] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876bd]"
                    >
                      {article.title}
                    </button>
                    <p className="mt-1 text-[10px] text-[#7d858a]">
                      {article.category}
                    </p>
                    <p className="mt-2 text-xs leading-[1.8] text-[#30383d]">
                      {article.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#0876bd] hover:underline"
                    >
                      Read article <ArrowRight size={12} />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-md border border-[#e5e5e5] px-5 py-8 text-center">
                <Search size={26} className="mx-auto text-[#8a969d]" />
                <h3 className="mt-3 text-sm font-semibold">No articles found</h3>
                <p className="mt-2 text-xs leading-5 text-[#69767e]">
                  Try a different search term or choose another topic.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedTopic("All topics");
                  }}
                  className="mt-4 text-xs font-semibold text-[#0876bd] hover:underline"
                >
                  Show all articles
                </button>
              </div>
            )}
          </section>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="border-t border-[#eeeeee] px-5 py-7 sm:px-8 lg:border-l lg:border-t-0 lg:px-6">
          <h2 className="text-base font-semibold">Other ways we can help</h2>

          <div className="mt-5 space-y-6">
            <div className="flex items-start gap-3">
              <MessageCircle size={25} className="mt-0.5 shrink-0 text-[#0876bd]" />
              <div>
                <h3 className="text-xs font-semibold">
                  Professional Community Guidelines
                </h3>
                <p className="mt-1 text-[11px] leading-[1.7] text-[#414b51]">
                  Learn how we aim to maintain a safe and professional
                  pharmaceutical community.
                </p>
                <Link
                  to="/community-guidelines"
                  className="mt-2 inline-block text-xs font-medium text-[#0876bd] hover:underline"
                >
                  Learn more
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <LockKeyhole size={25} className="mt-0.5 shrink-0 text-[#0876bd]" />
              <div>
                <h3 className="text-xs font-semibold">Privacy and account security</h3>
                <p className="mt-1 text-[11px] leading-[1.7] text-[#414b51]">
                  Find information about protecting your account and personal
                  information.
                </p>
                <Link
                  to="/privacy-policy"
                  className="mt-2 inline-block text-xs font-medium text-[#0876bd] hover:underline"
                >
                  Learn more
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Activity size={25} className="mt-0.5 shrink-0 text-[#0876bd]" />
              <div>
                <h3 className="text-xs font-semibold">Platform information</h3>
                <p className="mt-1 text-[11px] leading-[1.7] text-[#414b51]">
                  Explore information about PharmaLink and its professional
                  networking features.
                </p>
                <Link
                  to="/about"
                  className="mt-2 inline-block text-xs font-medium text-[#0876bd] hover:underline"
                >
                  Learn more
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CircleHelp size={25} className="mt-0.5 shrink-0 text-[#0876bd]" />
              <div>
                <h3 className="text-xs font-semibold">Contact support</h3>
                <p className="mt-1 text-[11px] leading-[1.7] text-[#414b51]">
                  Tell us about an account problem, technical issue, or
                  question that needs assistance.
                </p>
                <Link
                  to="/contact"
                  className="mt-2 inline-block text-xs font-medium text-[#0876bd] hover:underline"
                >
                  Contact us
                </Link>
              </div>
            </div>

            <div className="rounded-md bg-[#f5f8fa] p-4">
              <div className="flex items-center gap-2">
                <Mail size={17} className="text-[#0876bd]" />
                <h3 className="text-xs font-semibold">Can't find your answer?</h3>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-[#53636d]">
                Get in touch with PharmaLink for help with your question.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0876bd] hover:underline"
              >
                Contact support <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}
