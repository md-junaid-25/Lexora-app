import { useState } from 'react';

const emptyForm = { word: '', meaning: '', difficulty: 'medium' };

export default function WordModal({ open, initialWord, onSave, onClose }) {
  const [form, setForm] = useState(initialWord || emptyForm);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Reset local form state whenever the modal is opened for a new word.
  if (open && initialWord?.id !== form.id && !isSaving) {
    setForm(initialWord || emptyForm);
  }

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.word.trim() || !form.meaning.trim()) {
      setError('Please fill in both the word and its meaning.');
      return;
    }

    setIsSaving(true);
    try {
      await onSave({ word: form.word.trim(), meaning: form.meaning.trim(), difficulty: form.difficulty });
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4 py-6" role="dialog" aria-modal="true">
      <form onSubmit={handleSubmit} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg bg-paper p-6 shadow-card dark:bg-night-dim">
        <h2 className="font-display text-xl font-semibold text-ink dark:text-paper">
          {initialWord ? 'Edit entry' : 'Add a new word'}
        </h2>

        <label className="mt-5 block text-sm font-medium text-ink dark:text-paper">
          Word
          <input
            autoFocus
            value={form.word}
            onChange={(e) => setForm({ ...form, word: e.target.value })}
            placeholder="e.g. Ephemeral"
            className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night dark:text-paper"
          />
        </label>

        <label className="mt-4 block text-sm font-medium text-ink dark:text-paper">
          Meaning
          <textarea
            value={form.meaning}
            onChange={(e) => setForm({ ...form, meaning: e.target.value })}
            placeholder="What does it mean?"
            rows={3}
            className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night dark:text-paper"
          />
        </label>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-ink dark:text-paper">Difficulty</legend>
          <div className="mt-2 flex gap-2">
            {['easy', 'medium', 'hard'].map((level) => (
              <button
                type="button"
                key={level}
                onClick={() => setForm({ ...form, difficulty: level })}
                className={`rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors ${
                  form.difficulty === level
                    ? 'border-ink bg-ink text-paper dark:border-bloom dark:bg-bloom'
                    : 'border-paper-dim text-slate hover:border-slate dark:border-white/10 dark:text-paper/60 dark:hover:border-white/30'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </fieldset>

        {error && <p className="mt-3 text-sm text-brick">{error}</p>}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-4 py-2 text-sm font-medium text-slate hover:bg-paper-dim dark:text-paper/60 dark:hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper hover:opacity-90 disabled:opacity-60 dark:bg-bloom"
          >
            {isSaving ? 'Saving…' : 'Save word'}
          </button>
        </div>
      </form>
    </div>
  );
}
