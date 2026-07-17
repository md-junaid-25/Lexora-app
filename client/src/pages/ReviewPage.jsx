import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, RotateCcw } from 'lucide-react';
import { useWords } from '../context/WordsContext.jsx';

const difficultyStyles = {
  easy: 'text-teal border-teal/40 bg-teal/5',
  medium: 'text-gold border-gold/40 bg-gold/5',
  hard: 'text-brick border-brick/40 bg-brick/5',
};

// Words that have never been reviewed (or were reviewed longest ago)
// surface first, so a session naturally works through the backlog.
function buildQueue(words) {
  return [...words]
    .sort((a, b) => {
      const aTime = a.lastReviewedAt ? new Date(a.lastReviewedAt).getTime() : 0;
      const bTime = b.lastReviewedAt ? new Date(b.lastReviewedAt).getTime() : 0;
      return aTime - bTime;
    })
    .map((w) => w.id);
}

export default function ReviewPage() {
  const { words, reviewWord } = useWords();
  const [queue, setQueue] = useState(() => buildQueue(words));
  const [revealed, setRevealed] = useState(false);
  const [sessionStats, setSessionStats] = useState({ known: 0, unknown: 0 });

  const wordsById = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);
  const currentWord = queue.length ? wordsById.get(queue[0]) : null;
  const totalInSession = sessionStats.known + sessionStats.unknown;

  const restart = () => {
    setQueue(buildQueue(words));
    setSessionStats({ known: 0, unknown: 0 });
    setRevealed(false);
  };

  const handleAnswer = async (result) => {
    const [id, ...rest] = queue;
    setSessionStats((s) => ({ ...s, [result]: s[result] + 1 }));
    setRevealed(false);

    // "Still learning" sends the word to the back of this session's
    // queue so it comes up again before the session ends.
    setQueue(result === 'unknown' ? [...rest, id] : rest);

    try {
      await reviewWord(id, result);
    } catch {
      // Non-fatal: the review session can continue even if the
      // background sync fails; the word will just be re-reviewed later.
    }
  };

  if (words.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Brain className="h-10 w-10 text-slate/40" />
        <p className="mt-4 font-display text-xl text-ink dark:text-paper">Nothing to review yet</p>
        <p className="mt-1 max-w-sm text-sm text-slate dark:text-paper/60">
          Add a few words to your dictionary first, then come back here to practice them.
        </p>
        <Link
          to="/app/words"
          className="mt-5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 dark:bg-bloom"
        >
          Go to My Words
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink dark:text-paper">Review</h1>
          <p className="mt-1 text-slate dark:text-paper/60">Flip each card, then say whether you knew it.</p>
        </div>
        <button
          onClick={restart}
          className="flex items-center gap-1.5 rounded-md border border-paper-dim px-3 py-1.5 text-xs font-medium text-slate hover:bg-paper-dim dark:border-white/15 dark:text-paper/70 dark:hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Restart session
        </button>
      </div>

      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">
        {totalInSession} reviewed this session · {queue.length} card{queue.length === 1 ? '' : 's'} left
      </p>

      {!currentWord ? (
        <div className="mt-12 rounded-lg border border-paper-dim bg-white/60 p-10 text-center shadow-card dark:border-white/10 dark:bg-night-dim/60">
          <p className="font-display text-2xl text-ink dark:text-paper">Session complete 🎉</p>
          <p className="mt-2 text-sm text-slate dark:text-paper/60">
            {sessionStats.known} known · {sessionStats.unknown} still sinking in.
          </p>
          <button
            onClick={restart}
            className="mt-6 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 dark:bg-bloom"
          >
            Review again
          </button>
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center">
          <div className="w-full max-w-md rounded-xl border border-paper-dim bg-white/70 p-8 text-center shadow-card dark:border-white/10 dark:bg-night-dim/70">
            <p className="font-mono text-[11px] uppercase tracking-widest text-slate/60 dark:text-paper/40">
              {revealed ? 'Meaning' : 'What does this mean?'}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold capitalize text-ink dark:text-paper">
              {currentWord.word}
            </h2>

            {revealed ? (
              <>
                <span
                  className={`mt-4 inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${difficultyStyles[currentWord.difficulty]}`}
                >
                  {currentWord.difficulty}
                </span>
                <p className="mt-4 text-base leading-relaxed text-slate dark:text-paper/70">{currentWord.meaning}</p>
              </>
            ) : (
              <button
                onClick={() => setRevealed(true)}
                className="mt-6 rounded-md border border-paper-dim px-4 py-2 text-sm font-medium text-ink hover:bg-paper-dim dark:border-white/15 dark:text-paper dark:hover:bg-white/10"
              >
                Reveal meaning
              </button>
            )}
          </div>

          {revealed && (
            <div className="mt-5 flex w-full max-w-md gap-3">
              <button
                onClick={() => handleAnswer('unknown')}
                className="flex-1 rounded-md border border-brick px-4 py-2.5 text-sm font-semibold text-brick hover:bg-brick hover:text-paper"
              >
                Still learning
              </button>
              <button
                onClick={() => handleAnswer('known')}
                className="flex-1 rounded-md border border-teal bg-teal px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90"
              >
                Got it
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
