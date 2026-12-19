
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  //Mail,
  MessageCircle,
  ShieldCheck,
  Accessibility,
  //BriefcaseBusiness,
  CircleHelp,
  CheckCircle2,
  Clock,
  ChevronDown,
  Send,
  FileText,
  //LockKeyhole,
  Headphones,
} from "lucide-react";

//const GREEN = "#007653";
//const NAVY = "#172b39";
//const BLUE = "#0876b5";

const inquiryOptions = [
  "General inquiry",
  "Account access and login",
  "Profile and connections",
  "Jobs and internships",
  "Research and communities",
  "Privacy and data",
  "Accessibility issue",
  "Report inappropriate content",
  "Copyright concern",
  "Technical issue",
  "Other",
];

function Footer() {
  const groups = [
    {
      title: "Platform",
      links: [
        ["About", "/about"],
        ["Professional Network", "/feed"],
        ["Jobs & Internships", "/jobs"],
        ["Communities", "/communities"],
      ],
    },
    {
      title: "Resources",
      links: [
        ["Help Center", "/help"],
        ["Contact Us", "/contact"],
        ["Accessibility", "/accessibility"],
      ],
    },
    {
      title: "Legal",
      links: [
        ["User Agreement", "/user-agreement"],
        ["Privacy Policy", "/privacy-policy"],
        ["Cookie Policy", "/cookie-policy"],
        ["Copyright Policy", "/copyright-policy"],
        ["Community Guidelines", "/community-guidelines"],
      ],
    },
  ];

  return (
    <footer className="border-t border-[#e7e9e8] bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-[#007653] text-sm font-extrabold text-white">
              P
            </span>
            <span className="text-sm font-extrabold text-[#172b39]">
              Pharma<span className="text-[#008565]">Link</span>
            </span>
          </Link>

          <p className="mt-3 max-w-[220px] text-xs leading-6 text-[#718088]">
            A professional network for the pharmaceutical ecosystem.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-3 text-xs font-bold text-[#26343c]">
              {group.title}
            </h2>
            <nav aria-label={`${group.title} links`} className="space-y-2.5">
              {group.links.map(([label, href]) => (
                <Link
                  key={label}
                  to={href}
                  className="block w-fit text-xs text-[#6c7981] transition hover:text-[#007653] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007653]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="bg-[#f5f6f6] px-5 py-3 text-[10px] text-[#66747c] sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 PharmaLink Corporation</span>
          <span>Connect. Discover. Grow.</span>
        </div>
      </div>
    </footer>
  );
}

function SupportCard({
  icon,
  title,
  description,
  linkText,
  to,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  linkText: string;
  to: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-[#e5e9e7] bg-white p-5 transition hover:border-[#b8d7c9] hover:shadow-sm">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#edf7f2] text-[#007653]">
        {icon}
      </div>

      <h3 className="mt-4 text-sm font-semibold text-[#26343c]">{title}</h3>

      <p className="mt-2 flex-1 text-xs leading-6 text-[#65737b]">
        {description}
      </p>

      <Link
        to={to}
        className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#0876bd] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0876bd]"
      >
        {linkText} <ArrowRight size={13} />
      </Link>
    </article>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("General inquiry");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function resetForm() {
    setName("");
    setEmail("");
    setCategory("General inquiry");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  }

  return (
    <div className="min-h-screen bg-white font-sans text-[#26343c]">
      {/* TOP NAVIGATION */}
      <header className="border-b border-white/10 bg-[#0876ad] text-white">
        <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-sm bg-white text-lg font-extrabold text-[#0876ad]">
              P
            </span>
            <span className="text-xl font-semibold tracking-tight">
              PharmaLink <span className="font-normal text-white/80">Support</span>
            </span>
          </Link>

          <Link
            to="/help"
            className="rounded-md border border-white/40 px-3 py-2 text-xs font-medium transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Help Center
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-[#0876ad] text-white">
        <div className="mx-auto max-w-[1200px] px-5 pb-9 pt-8 sm:px-8 sm:pb-11">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">
            PharmaLink Support
          </p>

          <h1 className="max-w-[760px] text-[30px] font-normal leading-tight tracking-[-0.03em] sm:text-[40px]">
            Contact us. We're here to help.
          </h1>

          <p className="mt-3 max-w-[650px] text-sm leading-6 text-white/85 sm:text-base">
            Have a question, encountered a problem, or need help using
            PharmaLink? Choose the appropriate support option below.
          </p>

          <Link
            to="/help"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white underline underline-offset-4 hover:text-white/80"
          >
            Browse Help Center articles <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-12">
          {/* CONTACT FORM */}
          <section className="min-w-0">
            <div className="mb-6">
              <h2 className="text-xl font-semibold tracking-tight text-[#26343c] sm:text-2xl">
                Send us a message
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#66747c]">
                Tell us what you need help with. Providing the right details
                will help identify the issue.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-[#c9e5d6] bg-[#f0f9f3] p-6 sm:p-8"
              >
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#007653]">
                  <CheckCircle2 size={27} />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[#205b42]">
                  Your form is ready
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#526c60]">
                  Your message has passed the form validation. This page
                  is not yet connected to a support backend, so your
                  message has not been sent to PharmaLink.
                </p>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-5 rounded-md bg-[#007653] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#005c41] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007653]"
                >
                  Return to contact form
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-lg border border-[#e3e7e5] bg-white p-5 sm:p-7"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold text-[#35444d]"
                    >
                      Full name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-md border border-[#cfd7d9] px-3 py-3 text-sm outline-none transition placeholder:text-[#9aa4a9] focus:border-[#007653] focus:ring-2 focus:ring-[#007653]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold text-[#35444d]"
                    >
                      Email address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-[#cfd7d9] px-3 py-3 text-sm outline-none transition placeholder:text-[#9aa4a9] focus:border-[#007653] focus:ring-2 focus:ring-[#007653]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="mb-2 block text-xs font-semibold text-[#35444d]"
                  >
                    What can we help you with?{" "}
                    <span className="text-red-600">*</span>
                  </label>

                  <div className="relative">
                    <select
                      id="contact-category"
                      name="category"
                      required
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                      className="w-full appearance-none rounded-md border border-[#cfd7d9] bg-white px-3 py-3 pr-10 text-sm outline-none transition focus:border-[#007653] focus:ring-2 focus:ring-[#007653]/15"
                    >
                      {inquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#65737b]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-semibold text-[#35444d]"
                  >
                    Subject <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={4}
                    maxLength={150}
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Briefly describe your issue"
                    className="w-full rounded-md border border-[#cfd7d9] px-3 py-3 text-sm outline-none transition placeholder:text-[#9aa4a9] focus:border-[#007653] focus:ring-2 focus:ring-[#007653]/15"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#35444d]"
                    >
                      Message <span className="text-red-600">*</span>
                    </label>
                    <span className="text-[10px] text-[#849099]">
                      {message.length}/3000
                    </span>
                  </div>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={7}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Describe what happened and what you need help with..."
                    className="w-full resize-y rounded-md border border-[#cfd7d9] px-3 py-3 text-sm leading-6 outline-none transition placeholder:text-[#9aa4a9] focus:border-[#007653] focus:ring-2 focus:ring-[#007653]/15"
                  />
                  <p className="mt-2 text-[11px] leading-5 text-[#7b878e]">
                    Please do not include passwords, payment credentials,
                    or identifiable patient information.
                  </p>
                </div>

                <div className="rounded-md bg-[#f5f8f7] p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      size={19}
                      className="mt-0.5 shrink-0 text-[#007653]"
                    />
                    <p className="text-xs leading-5 text-[#53636d]">
                      Your information should be handled in accordance
                      with the applicable PharmaLink privacy practices.
                      Read our{" "}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-[#0876bd] hover:underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#007653] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#005c41] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007653] sm:w-auto"
                >
                  Preview submission <Send size={15} />
                </button>

                <p className="text-[10px] leading-5 text-[#89949a]">
                  Required fields are marked with an asterisk. This
                  demonstration form does not transmit your information.
                </p>
              </form>
            )}
          </section>

          {/* SUPPORT SIDEBAR */}
          <aside className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-[#26343c]">
                Other ways we can help
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#6a777e]">
                You may find an answer faster using one of our dedicated
                support resources.
              </p>
            </div>

            <SupportCard
              icon={<CircleHelp size={21} />}
              title="Help Center"
              description="Browse help articles about accounts, profiles, connections, jobs, and other PharmaLink features."
              linkText="Browse help articles"
              to="/help"
            />

            <SupportCard
              icon={<ShieldCheck size={21} />}
              title="Privacy and data"
              description="Learn about personal information, privacy practices, and responsible data handling."
              linkText="View Privacy Policy"
              to="/privacy-policy"
            />

            <SupportCard
              icon={<Accessibility size={21} />}
              title="Accessibility support"
              description="Let us know about accessibility barriers that make PharmaLink difficult to use."
              linkText="Accessibility information"
              to="/accessibility"
            />

            <SupportCard
              icon={<MessageCircle size={21} />}
              title="Community and safety"
              description="Find the rules for professional participation and how to report inappropriate content."
              linkText="View Community Guidelines"
              to="/community-guidelines"
            />

            <SupportCard
              icon={<FileText size={21} />}
              title="Copyright concerns"
              description="Learn about copyright complaints, content ownership, and reporting procedures."
              linkText="View Copyright Policy"
              to="/copyright-policy"
            />

            <div className="rounded-lg border border-[#e2e8e5] bg-[#f6f8f7] p-5">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#007653]" />
                <h3 className="text-sm font-semibold text-[#26343c]">
                  Before contacting us
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-[#65737b]">
                Include a clear description of the issue and the steps
                needed to reproduce it. Never send your password or
                verification codes to someone claiming to be support.
              </p>

              <Link
                to="/help"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0876bd] hover:underline"
              >
                Visit Help Center <ArrowRight size={13} />
              </Link>
            </div>

            <div className="rounded-lg bg-[#172b39] p-5 text-white">
              <Headphones size={23} className="text-[#8edbc1]" />
              <h3 className="mt-3 text-sm font-semibold">
                We're building a better experience
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Your feedback helps PharmaLink improve the experience
                for pharmacy students, professionals, researchers,
                educators, and organizations.
              </p>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8edbc1] hover:underline"
              >
                About PharmaLink <ArrowRight size={13} />
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
