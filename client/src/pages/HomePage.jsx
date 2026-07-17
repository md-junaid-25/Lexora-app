import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Brain } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useWords } from '../context/WordsContext.jsx';
import { getRandomWords } from '../data/wordBank.js';
import { calculateStreak } from '../utils/streak.js';

export default function HomePage() {
  const { user } = useAuth();
  const { words, createWord } = useWords();
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [addingWord, setAddingWord] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSuggestions() {
      setIsLoading(true);
      const candidates = getRandomWords(6);

      const results = await Promise.all(
        candidates.map(async (word) => {
          try {
            const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
            const data = await res.json();
            if (!Array.isArray(data)) return null;
            return {
              word: data[0].word,
              meaning: data[0].meanings?.[0]?.definitions?.[0]?.definition || 'No definition found.',
            };
          } catch {
            return null;
          }
        })
      );

      if (!cancelled) {
        setSuggestions(results.filter(Boolean));
        setIsLoading(false);
      }
    }

    loadSuggestions();
    return () => {
      cancelled = true;
    };
  }, []);

  const isSaved = (word) => words.some((w) => w.word.toLowerCase() === word.toLowerCase());

  const handleAdd = async (suggestion) => {
    setAddingWord(suggestion.word);
    try {
      await createWord({ word: suggestion.word, meaning: suggestion.meaning, difficulty: 'medium' });
    } finally {
      setAddingWord(null);
    }
  };

  const firstName = user?.name?.split(' ')[0] || 'there';
  const accentBorders = ['border-t-gold', 'border-t-teal', 'border-t-bloom'];
  const streak = calculateStreak(words);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-lg bg-gradient-to-r from-ink to-bloom px-6 py-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-paper">Hey, {firstName}</h1>
          <p className="mt-1 text-paper/80">Here are a few words worth adding to your collection today.</p>
        </div>
        {streak > 0 && (
          <div className="flex shrink-0 items-center gap-2 self-start rounded-full bg-white/15 px-4 py-2 text-paper sm:self-auto">
            <Flame className="h-5 w-5 text-gold" />
            <span className="text-sm font-semibold">{streak}-day streak</span>
          </div>
        )}
      </div>

      {words.length > 0 && (
        <Link
          to="/app/review"
          className="mt-4 flex items-center justify-between rounded-lg border border-paper-dim bg-white/60 px-5 py-3 shadow-card transition-colors hover:border-bloom/40 dark:border-white/10 dark:bg-night-dim/60"
        >
          <div className="flex items-center gap-3">
            <Brain className="h-5 w-5 text-bloom" />
            <span className="text-sm font-medium text-ink dark:text-paper">
              Practice the {words.length} word{words.length === 1 ? '' : 's'} in your dictionary
            </span>
          </div>
          <span className="text-xs font-semibold text-bloom">Start review →</span>
        </Link>
      )}
      {isLoading ? (
        <p className="mt-10 font-mono text-sm text-slate dark:text-paper/50">Fetching today's words…</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {suggestions.map((s, i) => {
            const saved = isSaved(s.word);
            return (
              <div
                key={s.word}
                className={`rounded-lg border-t-4 border border-paper-dim bg-white/60 p-5 shadow-card dark:border-white/10 dark:bg-night-dim/60 ${accentBorders[i % accentBorders.length]}`}
              >
                <h3 className="font-display text-lg font-semibold capitalize text-ink dark:text-paper">{s.word}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate dark:text-paper/70">{s.meaning}</p>
                <button
                  onClick={() => handleAdd(s)}
                  disabled={saved || addingWord === s.word}
                  className={`mt-4 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    saved
                      ? 'cursor-default bg-paper-dim text-slate dark:bg-white/10 dark:text-paper/50'
                      : 'bg-ink text-paper hover:opacity-90 dark:bg-bloom'
                  } disabled:opacity-60`}
                >
                  {saved ? 'Already saved' : addingWord === s.word ? 'Adding…' : 'Add to collection'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
