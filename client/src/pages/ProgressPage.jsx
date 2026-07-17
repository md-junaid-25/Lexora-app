import { Flame, BookOpen, CheckCircle2 } from 'lucide-react';
import { useWords } from '../context/WordsContext.jsx';
import { calculateStreak } from '../utils/streak.js';

const difficulties = [
  { key: 'easy', label: 'Easy', barClass: 'bg-teal' },
  { key: 'medium', label: 'Medium', barClass: 'bg-gold' },
  { key: 'hard', label: 'Hard', barClass: 'bg-brick' },
];

export default function ProgressPage() {
  const { words } = useWords();
  const total = words.length;
  const streak = calculateStreak(words);
  const reviewedCount = words.filter((w) => w.reviewCount > 0).length;
  const counts = words.reduce(
    (acc, w) => {
      acc[w.difficulty] = (acc[w.difficulty] || 0) + 1;
      return acc;
    },
    { easy: 0, medium: 0, hard: 0 }
  );

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dayCount = words.filter((w) => new Date(w.createdAt).toDateString() === date.toDateString()).length;
    return { label: date.toLocaleDateString(undefined, { weekday: 'short' }), count: dayCount };
  });
  const maxDayCount = Math.max(1, ...last7Days.map((d) => d.count));

  const statCardClasses =
    'rounded-lg border border-paper-dim bg-white/60 p-6 shadow-card dark:border-white/10 dark:bg-night-dim/60';

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink dark:text-paper">Progress</h1>
      <p className="mt-1 text-slate dark:text-paper/60">A look at how your dictionary is growing.</p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={statCardClasses}>
          <BookOpen className="h-5 w-5 text-slate/50 dark:text-paper/40" />
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">
            Total words
          </p>
          <p className="mt-1 font-display text-4xl font-semibold text-ink dark:text-paper">{total}</p>
        </div>

        <div className={statCardClasses}>
          <Flame className="h-5 w-5 text-gold" />
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">
            Day streak
          </p>
          <p className="mt-1 font-display text-4xl font-semibold text-ink dark:text-paper">{streak}</p>
        </div>

        <div className={statCardClasses}>
          <CheckCircle2 className="h-5 w-5 text-teal" />
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">
            Words reviewed
          </p>
          <p className="mt-1 font-display text-4xl font-semibold text-ink dark:text-paper">{reviewedCount}</p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-paper-dim bg-white/60 p-6 shadow-card dark:border-white/10 dark:bg-night-dim/60">
        <p className="font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">By difficulty</p>
        <div className="mt-4 space-y-3">
          {difficulties.map((d) => {
            const count = counts[d.key];
            const pct = total ? Math.round((count / total) * 100) : 0;
            return (
              <div key={d.key}>
                <div className="flex justify-between text-sm text-ink dark:text-paper">
                  <span>{d.label}</span>
                  <span className="font-mono text-slate dark:text-paper/60">{count}</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-paper-dim dark:bg-white/10">
                  <div className={`h-full ${d.barClass}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-paper-dim bg-white/60 p-6 shadow-card dark:border-white/10 dark:bg-night-dim/60">
        <p className="font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">Added in the last 7 days</p>
        <div className="mt-4 flex h-32 items-end gap-3">
          {last7Days.map((day) => (
            <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-24 w-full items-end">
                <div
                  className="w-full rounded-t-sm bg-ink/80 dark:bg-bloom/80"
                  style={{ height: `${(day.count / maxDayCount) * 100}%`, minHeight: day.count ? '6px' : '2px' }}
                />
              </div>
              <span className="font-mono text-[10px] uppercase text-slate dark:text-paper/50">{day.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
