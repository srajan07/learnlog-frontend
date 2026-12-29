import { Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import "./Landing.css";

const features = [
  ["✎", "Capture what you learn", "Write daily logs, share your discoveries and keep the small details from getting lost in your notes."],
  ["↗", "See your progress", "Build a visible record of your learning journey. Every entry is proof that you're moving forward."],
  ["✦", "Grow with others", "Find motivation in the community, exchange ideas and celebrate the small wins that keep you going."],
];
const steps = [
  ["DAY 1 · LEARN", "Explore something new", "Spend a few minutes on a topic you care about."],
  ["DAY 2 · LOG", "Write it down", "Capture what clicked and what you got stuck on, while it's fresh."],
  ["DAY 3 · SHARE", "Make progress visible", "Post your journey, learn from others and see how far you've come."],
];
const examples = [
  ["Finally understood how state updates trigger a re-render.", "React"],
  ["One problem, three approaches. Today I learned to slow down.", "DSA"],
  ["My first API is live. It's small, but it's mine.", "Node.js"],
];

const dark = "rounded-full bg-[#17211b] px-5 py-3 text-sm font-semibold !text-white hover:bg-[#2c3b31]";
const eyebrow = "text-xs font-bold uppercase tracking-widest text-[#4d7c0f]";
const h2 = "mt-3 text-3xl font-bold tracking-tight sm:text-4xl";
const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const Logo = () => (
  <span className="flex items-center gap-2 text-lg font-bold">
    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#c4f06d] text-sm" aria-hidden="true">L</span>
    LearnLog
  </span>
);

export default function Landing() {
  const { user } = useAuth();
  const start = user ? "/dashboard" : "/register";
  const explore = user ? "/community" : "/sample";

  return (
    <div className="landing min-h-screen bg-[#f7f8f2] text-[#17211b]">
      <header className={`${wrap} flex items-center justify-between gap-3 py-5`}>
        <Logo />
        <nav aria-label="Page sections" className="hidden gap-8 text-sm md:flex">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#community">Community</a>
        </nav>
        <div className="flex items-center gap-3">
          {!user && <Link to="/login" className="text-sm font-semibold">Sign in</Link>}
          <Link to={start} className={`${dark} whitespace-nowrap !px-4 !py-2`}>{user ? "Dashboard" : "Get started"}</Link>
        </div>
      </header>

      <main>
        <section className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-2 md:py-24`}>
          <div>
            <p className={eyebrow}>● Your learning, in public</p>
            <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">Small steps. Real progress.</h1>
            <p className="!mt-6 max-w-md text-[#4b574f]">
              A space to document what you're learning, reflect on your growth and build momentum, one day at a time.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={start} className={dark}>{user ? "Go to your dashboard" : "Start learning today"} →</Link>
              <Link to={explore} className="rounded-full bg-white px-5 py-3 text-sm font-semibold shadow-sm">
                {user ? "Explore the community" : "See an example journey"}
              </Link>
            </div>
          </div>

          {/* Decorative CSS illustration of a journal */}
          <div className="relative mx-auto h-80 w-full max-w-sm" aria-hidden="true">
            <div className="absolute right-2 top-16 h-44 w-44 rounded-full bg-[#b9ea6a] opacity-70 blur-2xl" />
            <div className="absolute inset-4 rounded-full border border-dashed border-[#cbd5c0]" />
            <div className="floating absolute left-10 top-8 w-56 rotate-6 rounded-2xl bg-white p-6 shadow-xl">
              <p className="text-[10px] font-bold tracking-widest text-[#4d7c0f]">MY LEARNING LOG</p>
              <p className="mt-3 text-xl font-bold leading-tight">Progress is built daily.</p>
              <div className="mt-5 h-1.5 w-2/3 rounded bg-[#84cc16]" />
              <div className="mt-4 h-1.5 rounded bg-[#e8ecdf]" />
              <div className="mt-3 h-1.5 w-4/5 rounded bg-[#e8ecdf]" />
              <div className="mt-3 h-1.5 w-3/5 rounded bg-[#e8ecdf]" />
            </div>
            <span className="floating-late absolute right-0 top-6 rounded-xl bg-white px-4 py-2 text-xs font-semibold shadow-lg">✎ One entry a day</span>
            <span className="floating-late absolute bottom-6 left-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold shadow-lg">↗ Reflection saved</span>
          </div>
        </section>

        <p className="border-y border-[#e5e9dc] px-5 py-4 text-center text-xs text-[#5b675f]">
          MADE FOR THE CURIOUS · Learn in public · Reflect often · Grow together
        </p>

        <section id="features" className={`${wrap} py-16 text-center`}>
          <p className={eyebrow}>A better way to learn</p>
          <h2 className={h2}>Turn effort into a story you can look back on.</h2>
          <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
            {features.map(([icon, title, text]) => (
              <article key={title} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#ecf8d8]" aria-hidden="true">{icon}</span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm text-[#4b574f]">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="bg-[#edf2e6] py-16 text-center">
          <div className={wrap}>
            <p className={eyebrow}>Simple by design</p>
            <h2 className={h2}>Show up. Share. Keep growing.</h2>
            <ol className="mt-10 grid gap-4 text-left md:grid-cols-3">
              {steps.map(([day, title, text]) => (
                <li key={day} className="rounded-2xl border border-[#dde5d1] p-6">
                  <p className={eyebrow}>{day}</p>
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-[#4b574f]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="community" className="bg-[#17211b] py-16 text-center text-white">
          <div className={wrap}>
            <p className="text-xs font-bold uppercase tracking-widest text-[#c4f06d]">Learning happens together</p>
            <h2 className={h2}>Every journey has a next chapter.</h2>
            <p className="mt-3 text-sm text-[#b9c4bc]">Example entries, showing the kind of progress you can share.</p>
            <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
              {examples.map(([title, tag]) => (
                <article key={title} className="rounded-2xl border border-[#33423a] bg-[#223028] p-6">
                  <p className="text-xs text-[#b9c4bc]">Example entry</p>
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <span className="mt-4 inline-block rounded-full bg-[#33423a] px-3 py-1 text-xs">{tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#dcf5ae] py-12">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-5`}>
            <div>
              <p className={eyebrow}>Your next step starts here</p>
              <h2 className={h2}>Make your learning count.</h2>
            </div>
            <Link to={start} className={dark}>{user ? "Open LearnLog" : "Join LearnLog"} →</Link>
          </div>
        </section>
      </main>

      <footer className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-8 text-sm`}>
        <Logo />
        <div className="flex gap-6">
          <Link to="/sample">Example</Link>
          <Link to={explore}>Community</Link>
          <Link to={user ? "/profile" : "/login"}>{user ? "Profile" : "Sign in"}</Link>
        </div>
      </footer>
    </div>
  );
}
