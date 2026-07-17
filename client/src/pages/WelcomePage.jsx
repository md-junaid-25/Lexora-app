import { Link } from 'react-router-dom';
import {
  BookOpen,
  Sparkles,
  User,
  ShieldCheck,
  Lock,
  Zap,
  Bookmark,
  Heart,
  Compass,
  Brain,
  TrendingUp,
} from 'lucide-react';

const trustBadges = [
  { icon: ShieldCheck, label: 'Free forever' },
  { icon: Lock, label: 'Your data, always private' },
  { icon: Zap, label: 'Fast & beautiful' },
];

const features = [
  {
    icon: Compass,
    title: 'Discover',
    body: 'Get a fresh set of words each visit, pulled from a live dictionary API.',
  },
  {
    icon: Bookmark,
    title: 'Collect',
    body: 'Save the words you love and build your personal collection.',
  },
  {
    icon: Brain,
    title: 'Review',
    body: 'Flip through flashcards and revisit words until they stick.',
  },
  {
    icon: TrendingUp,
    title: 'Track Progress',
    body: 'See your growth and stay motivated with streaks and stats.',
  },
];

const steps = [
  {
    n: '1',
    title: 'Create your dictionary',
    body: 'Sign up in seconds — no credit card, no clutter, just your own space for words.',
  },
  {
    n: '2',
    title: 'Discover & collect',
    body: 'Browse daily word suggestions with real definitions, or add any word you come across yourself.',
  },
  {
    n: '3',
    title: 'Review & grow',
    body: "Practice with flashcards, tag what's still tricky, and watch your streak and word count climb.",
  },
];

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-slate transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper"
    >
      {children}
    </a>
  );
}

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-paper dark:bg-night">
      {/* Nav */}
      <nav className="sticky top-0 z-20 border-b border-paper-dim bg-paper/80 backdrop-blur dark:border-white/10 dark:bg-night/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-ink to-bloom text-paper">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg italic leading-none text-ink dark:text-paper">Lexora</p>
              <p className="mt-0.5 text-[11px] text-slate dark:text-paper/50">Your personal dictionary</p>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <NavLink href="#top">Home</NavLink>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#how-it-works">How it works</NavLink>
            <NavLink href="#about">About</NavLink>
          </div>

          <Link
            to="/login"
            className="flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 dark:bg-bloom"
          >
            <User className="h-3.5 w-3.5" /> Log in
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <header id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-bloom/20 blur-3xl dark:bg-bloom/25" />
        <div className="pointer-events-none absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl dark:bg-gold/10" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-16 lg:grid-cols-2 lg:py-24">
          {/* Left: copy */}
          <div>
            <span className="inline-block rounded-full bg-bloom/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-bloom">
              A personal dictionary, entry #1
            </span>

            <h1 className="mt-6 font-display text-6xl font-bold leading-[0.95] text-ink dark:text-paper sm:text-7xl">
              Lexora
            </h1>
            <p className="mt-3 font-mono text-base text-bloom">/lɛkˈsɔːrə/ · noun</p>

            <ol className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bloom text-xs font-semibold text-paper">
                  1
                </span>
                <span className="text-lg text-slate dark:text-paper/70">
                  A place to collect every word worth remembering.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bloom text-xs font-semibold text-paper">
                  2
                </span>
                <span className="text-lg text-slate dark:text-paper/70">
                  The habit of getting a little more articulate, one entry at a time.
                </span>
              </li>
            </ol>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/signup"
                className="flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-ink to-bloom px-6 py-3 text-sm font-semibold text-paper shadow-card hover:opacity-90"
              >
                <Sparkles className="h-4 w-4" /> Start your dictionary — it's free
              </Link>
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 rounded-md border border-paper-dim px-6 py-3 text-sm font-semibold text-ink hover:border-slate dark:border-white/15 dark:text-paper dark:hover:border-white/40"
              >
                <User className="h-4 w-4" /> I already have an account
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-1.5 text-xs text-slate dark:text-paper/50">
                  <badge.icon className="h-3.5 w-3.5 text-bloom" />
                  {badge.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: floating word-card mockup */}
          <div className="relative hidden h-96 lg:block">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute h-72 w-64 -rotate-6 rounded-2xl bg-gold/20 shadow-card" />
              <div className="absolute h-72 w-64 rotate-3 rounded-2xl bg-bloom/20 shadow-card" />
              <div className="relative h-72 w-72 rounded-2xl border border-paper-dim bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-night-dim">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink dark:text-paper">serendipity</h3>
                    <p className="mt-1 font-mono text-sm text-bloom">/ˌserənˈdɪpɪti/ · noun</p>
                  </div>
                  <Bookmark className="h-5 w-5 shrink-0 text-bloom" fill="currentColor" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate dark:text-paper/70">
                  The occurrence and development of events by chance in a happy or beneficial way.
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="rounded-full border border-gold/40 bg-gold/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold">
                    medium
                  </span>
                  <Heart className="h-4 w-4 text-slate/40 dark:text-paper/30" />
                </div>
              </div>
            </div>
            <Sparkles className="absolute left-6 top-6 h-5 w-5 text-gold" />
            <Sparkles className="absolute bottom-10 right-2 h-4 w-4 text-bloom" />
          </div>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="border-t border-paper-dim px-6 py-20 dark:border-white/10">
        <div className="mx-auto max-w-6xl text-center">
          <span className="inline-block rounded-full bg-bloom/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-bloom">
            How Lexora helps you
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink dark:text-paper sm:text-4xl">
            Build your vocabulary. Beautifully.
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-slate dark:text-paper/60">
            Everything you need to discover, collect, and remember new words.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-paper-dim bg-white/60 p-6 text-left shadow-card dark:border-white/10 dark:bg-night-dim/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-bloom/10 text-bloom">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-paper">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate dark:text-paper/60">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-paper-dim bg-paper-dim/40 px-6 py-20 dark:border-white/10 dark:bg-white/5">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-semibold text-ink dark:text-paper">How it works</h2>
          <div className="mt-12 space-y-10">
            {steps.map((step) => (
              <div key={step.n} className="flex gap-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-bloom/40 font-mono text-sm text-bloom">
                  {step.n}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink dark:text-paper">{step.title}</h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate dark:text-paper/60">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-paper-dim px-6 py-20 dark:border-white/10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-ink dark:text-paper">About Lexora</h2>
          <p className="mt-4 leading-relaxed text-slate dark:text-paper/60">
            Lexora started as a simple idea: vocabulary should feel like collecting, not memorizing. Every word you
            save becomes part of a dictionary that's entirely yours — searchable, taggable, and reviewable whenever
            you want to revisit it.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden border-t border-paper-dim px-6 pb-10 pt-16 dark:border-white/10">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bloom/10 to-transparent" />
        <div className="relative flex flex-col items-center gap-4 text-center">
          <p className="flex items-center gap-2 font-display text-lg italic text-ink dark:text-paper">
            <Heart className="h-4 w-4 fill-bloom text-bloom" />A better vocabulary begins with a single word.
          </p>
          <p className="font-mono text-xs text-slate dark:text-paper/40">
            © {new Date().getFullYear()} Lexora — built for lifelong word collectors.
          </p>
        </div>
      </footer>
    </div>
  );
}
