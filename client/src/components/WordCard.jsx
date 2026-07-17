import { Bookmark, Pencil, Trash2 } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext.jsx';

const difficultyStyles = {
  easy: 'text-teal border-teal/40 bg-teal/5 dark:bg-teal/10',
  medium: 'text-gold border-gold/40 bg-gold/5 dark:bg-gold/10',
  hard: 'text-brick border-brick/40 bg-brick/5 dark:bg-brick/10',
};

export default function WordCard({ word, onEdit, onDelete, onToggleFavorite }) {
  const { preferences } = usePreferences();
  const emphasizeHard = preferences.highlightDifficult && word.difficulty === 'hard';

  return (
    <article
      className={`group relative rounded-lg border bg-white/60 p-5 shadow-card transition-shadow hover:shadow-lg dark:bg-night-dim/60 ${
        emphasizeHard ? 'border-brick/50 ring-1 ring-brick/20' : 'border-paper-dim dark:border-white/10'
      }`}
    >
      <button
        onClick={() => onToggleFavorite(word)}
        aria-label={word.favorite ? 'Remove from favorites' : 'Add to favorites'}
        className={`absolute right-4 top-4 rounded-md p-1 transition-colors ${
          word.favorite ? 'text-bloom' : 'text-slate/30 hover:text-bloom dark:text-paper/20'
        }`}
      >
        <Bookmark className="h-4 w-4" fill={word.favorite ? 'currentColor' : 'none'} />
      </button>

      <div className="flex items-start justify-between gap-3 pr-6">
        <h3 className="font-display text-xl font-semibold capitalize text-ink dark:text-paper">{word.word}</h3>
      </div>

      <span
        className={`mt-2 inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${difficultyStyles[word.difficulty]}`}
      >
        {word.difficulty}
      </span>

      <div className="entry-rule mt-3 mb-3 h-px w-full opacity-60 dark:opacity-30" />

      <p className="text-sm leading-relaxed text-slate dark:text-paper/70">{word.meaning}</p>

      <div className="mt-4 flex items-center justify-between">
        <time className="font-mono text-[11px] text-slate/70 dark:text-paper/40">
          {new Date(word.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
        </time>
        <div className="flex gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
          <button
            onClick={() => onEdit(word)}
            aria-label="Edit word"
            className="rounded-md p-1.5 text-slate hover:bg-paper-dim hover:text-ink dark:text-paper/60 dark:hover:bg-white/10 dark:hover:text-paper"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onDelete(word)}
            aria-label="Delete word"
            className="rounded-md p-1.5 text-brick hover:bg-brick/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
