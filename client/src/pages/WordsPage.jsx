import { useMemo, useState } from 'react';
import { Plus, Bookmark } from 'lucide-react';
import WordCard from '../components/WordCard.jsx';
import WordModal from '../components/WordModal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { useWords } from '../context/WordsContext.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';

const sortOptions = [
  { value: 'alphabetical', label: 'A–Z' },
  { value: 'recent', label: 'Recently added' },
  { value: 'difficulty', label: 'Difficulty' },
];

const difficultyRank = { easy: 0, medium: 1, hard: 2 };

export default function WordsPage() {
  const { words, createWord, updateWord, deleteWord } = useWords();
  const { preferences } = usePreferences();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState(preferences.defaultSortBy);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [modalState, setModalState] = useState({ open: false, word: null });
  const [wordPendingDelete, setWordPendingDelete] = useState(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = query
      ? words.filter((w) => w.word.toLowerCase().includes(query) || w.meaning.toLowerCase().includes(query))
      : words;

    if (favoritesOnly) list = list.filter((w) => w.favorite);

    return [...list].sort((a, b) => {
      if (sortBy === 'alphabetical') return a.word.localeCompare(b.word);
      if (sortBy === 'difficulty') return difficultyRank[a.difficulty] - difficultyRank[b.difficulty];
      return new Date(b.createdAt) - new Date(a.createdAt); // recent
    });
  }, [words, search, sortBy, favoritesOnly]);

  // Grouping by first letter only makes sense for the alphabetical view -
  // it mirrors how a real dictionary is organized.
  const groups = useMemo(() => {
    if (sortBy !== 'alphabetical') return null;
    const map = new Map();
    for (const word of filtered) {
      const letter = word.word[0]?.toUpperCase() || '#';
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter).push(word);
    }
    return map;
  }, [filtered, sortBy]);

  const handleSave = async (data) => {
    if (modalState.word) {
      await updateWord(modalState.word.id, data);
    } else {
      await createWord(data);
    }
    setModalState({ open: false, word: null });
  };

  const confirmDelete = async () => {
    await deleteWord(wordPendingDelete.id);
    setWordPendingDelete(null);
  };

  const handleToggleFavorite = (word) => updateWord(word.id, { favorite: !word.favorite });

  const renderCard = (word) => (
    <WordCard
      key={word.id}
      word={word}
      onEdit={(w) => setModalState({ open: true, word: w })}
      onDelete={setWordPendingDelete}
      onToggleFavorite={handleToggleFavorite}
    />
  );

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink dark:text-paper">My Words</h1>
          <p className="mt-1 text-slate dark:text-paper/60">{words.length} entries in your dictionary.</p>
        </div>
        <button
          onClick={() => setModalState({ open: true, word: null })}
          className="flex items-center justify-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 dark:bg-bloom"
        >
          <Plus className="h-4 w-4" /> Add word
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your words…"
          className="w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night-dim dark:text-paper sm:max-w-xs"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night-dim dark:text-paper"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <button
          onClick={() => setFavoritesOnly((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            favoritesOnly
              ? 'border-bloom bg-bloom/10 text-bloom'
              : 'border-paper-dim text-slate hover:border-slate dark:border-white/15 dark:text-paper/60'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" fill={favoritesOnly ? 'currentColor' : 'none'} />
          Favorites only
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-display text-lg text-ink dark:text-paper">
            {words.length === 0 ? 'Your dictionary is empty.' : 'No words match your filters.'}
          </p>
          <p className="mt-1 text-sm text-slate dark:text-paper/60">
            {words.length === 0 ? 'Add your first word to get started.' : 'Try a different search term or filter.'}
          </p>
        </div>
      ) : groups ? (
        <div className="mt-8 space-y-8">
          {[...groups.entries()].map(([letter, letterWords]) => (
            <section key={letter}>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl italic text-gold">{letter}</span>
                <div className="h-px flex-1 bg-paper-dim dark:bg-white/10" />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">{letterWords.map(renderCard)}</div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">{filtered.map(renderCard)}</div>
      )}

      <WordModal
        open={modalState.open}
        initialWord={modalState.word}
        onSave={handleSave}
        onClose={() => setModalState({ open: false, word: null })}
      />

      <ConfirmDialog
        open={Boolean(wordPendingDelete)}
        title="Delete this word?"
        message={`"${wordPendingDelete?.word}" will be removed from your dictionary. This can't be undone.`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setWordPendingDelete(null)}
      />
    </div>
  );
}
