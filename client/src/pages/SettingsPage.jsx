import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useWords } from '../context/WordsContext.jsx';
import { usePreferences } from '../context/PreferencesContext.jsx';
import ToggleSwitch from '../components/ToggleSwitch.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

const sectionClasses =
  'rounded-lg border border-paper-dim bg-white/60 p-6 shadow-card dark:border-white/10 dark:bg-night-dim/60';
const labelClasses = 'text-sm font-medium text-ink dark:text-paper';
const rowClasses = 'flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0';
const selectClasses =
  'rounded-md border border-paper-dim bg-white px-3 py-1.5 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night dark:text-paper';

export default function SettingsPage() {
  const { user, updateProfile, logout } = useAuth();
  const { words, createWord, deleteWord } = useWords();
  const { preferences, updatePreferences, toggleTheme } = usePreferences();

  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '', avatar: user?.avatar || '' });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [importStatus, setImportStatus] = useState('');
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, avatar: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, message: '' });
    setIsSaving(true);
    try {
      await updateProfile(form);
      setStatus({ type: 'success', message: 'Profile updated.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(words, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lexora-backup.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportStatus('Importing…');

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) throw new Error('That file is not a valid Lexora backup.');

      let imported = 0;
      for (const entry of parsed) {
        if (!entry?.word || !entry?.meaning) continue;
        await createWord({
          word: entry.word,
          meaning: entry.meaning,
          difficulty: ['easy', 'medium', 'hard'].includes(entry.difficulty) ? entry.difficulty : 'medium',
        });
        imported += 1;
      }
      setImportStatus(`Imported ${imported} word${imported === 1 ? '' : 's'}.`);
    } catch (err) {
      setImportStatus(err.message || 'Could not read that file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResetCollection = async () => {
    setIsResetting(true);
    try {
      for (const word of words) {
        await deleteWord(word.id);
      }
    } finally {
      setIsResetting(false);
      setConfirmingReset(false);
    }
  };

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-3xl font-semibold text-ink dark:text-paper">Settings</h1>
      <p className="mt-1 text-slate dark:text-paper/60">Manage your profile and how Lexora looks and behaves.</p>

      {/* Profile */}
      <form onSubmit={handleSubmit} className={`mt-8 space-y-5 ${sectionClasses}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">Profile</p>

        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-paper-dim dark:bg-white/10">
            {form.avatar ? (
              <img src={form.avatar} alt="Your avatar" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-xl text-slate dark:text-paper/60">
                {form.name?.[0]?.toUpperCase() || '?'}
              </div>
            )}
          </div>
          <label className="text-sm font-medium text-teal hover:underline">
            Change photo
            <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
          </label>
        </div>

        <label className={`block ${labelClasses}`}>
          Name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night dark:text-paper"
          />
        </label>

        <label className={`block ${labelClasses}`}>
          Bio
          <textarea
            rows={3}
            maxLength={280}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="A short line about your vocabulary goals."
            className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night dark:text-paper"
          />
        </label>

        <label className={`block ${labelClasses}`}>
          Email
          <input
            disabled
            value={user?.email || ''}
            className="mt-1 w-full cursor-not-allowed rounded-md border border-paper-dim bg-paper-dim px-3 py-2 text-sm text-slate dark:border-white/10 dark:bg-white/5 dark:text-paper/50"
          />
        </label>

        {status.type && (
          <p className={`text-sm ${status.type === 'success' ? 'text-teal' : 'text-brick'}`}>{status.message}</p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-60 dark:bg-bloom"
        >
          {isSaving ? 'Saving…' : 'Save changes'}
        </button>
      </form>

      {/* Appearance */}
      <div className={`mt-6 ${sectionClasses}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">Appearance</p>

        <div className="mt-3 divide-y divide-paper-dim dark:divide-white/10">
          <div className={rowClasses}>
            <span className={labelClasses}>Dark mode</span>
            <ToggleSwitch checked={preferences.theme === 'dark'} onChange={toggleTheme} label="Toggle dark mode" />
          </div>

          <div className={rowClasses}>
            <span className={labelClasses}>Font size</span>
            <select
              value={preferences.fontSize}
              onChange={(e) => updatePreferences({ fontSize: e.target.value })}
              className={selectClasses}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>
      </div>

      {/* Word organization */}
      <div className={`mt-6 ${sectionClasses}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">Word organization</p>

        <div className="mt-3 divide-y divide-paper-dim dark:divide-white/10">
          <div className={rowClasses}>
            <span className={labelClasses}>Default sort order</span>
            <select
              value={preferences.defaultSortBy}
              onChange={(e) => updatePreferences({ defaultSortBy: e.target.value })}
              className={selectClasses}
            >
              <option value="alphabetical">Alphabetical</option>
              <option value="recent">Recently added</option>
              <option value="difficulty">Difficulty</option>
            </select>
          </div>

          <div className={rowClasses}>
            <div>
              <span className={labelClasses}>Highlight hard words</span>
              <p className="text-xs text-slate dark:text-paper/50">Adds an outline to words tagged "hard".</p>
            </div>
            <ToggleSwitch
              checked={preferences.highlightDifficult}
              onChange={(value) => updatePreferences({ highlightDifficult: value })}
              label="Toggle difficulty highlighting"
            />
          </div>
        </div>
      </div>

      {/* Data management */}
      <div className={`mt-6 ${sectionClasses}`}>
        <p className="font-mono text-xs uppercase tracking-widest text-slate dark:text-paper/50">Data management</p>

        <div className="mt-3 divide-y divide-paper-dim dark:divide-white/10">
          <div className={rowClasses}>
            <div>
              <span className={labelClasses}>Export your words</span>
              <p className="text-xs text-slate dark:text-paper/50">Download everything as a JSON backup.</p>
            </div>
            <button
              onClick={handleExport}
              className="rounded-md border border-paper-dim px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper-dim dark:border-white/15 dark:text-paper dark:hover:bg-white/10"
            >
              Download
            </button>
          </div>

          <div className={rowClasses}>
            <div>
              <span className={labelClasses}>Import words</span>
              <p className="text-xs text-slate dark:text-paper/50">
                {importStatus || 'Restore from a previously exported JSON file.'}
              </p>
            </div>
            <label className="cursor-pointer rounded-md border border-paper-dim px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper-dim dark:border-white/15 dark:text-paper dark:hover:bg-white/10">
              Upload
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="mt-6 rounded-lg border border-brick/30 bg-brick/5 p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-brick">Danger zone</p>

        <div className="mt-3 divide-y divide-brick/15">
          <div className={rowClasses}>
            <div>
              <span className="text-sm font-medium text-ink dark:text-paper">Delete all words</span>
              <p className="text-xs text-slate dark:text-paper/50">Permanently remove every entry in your dictionary.</p>
            </div>
            <button
              onClick={() => setConfirmingReset(true)}
              disabled={words.length === 0}
              className="rounded-md border border-brick px-3 py-1.5 text-sm font-medium text-brick hover:bg-brick hover:text-paper disabled:opacity-40"
            >
              Delete all
            </button>
          </div>

          <div className={rowClasses}>
            <span className="text-sm font-medium text-ink dark:text-paper">Sign out of Lexora</span>
            <button
              onClick={logout}
              className="rounded-md border border-brick px-3 py-1.5 text-sm font-medium text-brick hover:bg-brick hover:text-paper"
            >
              Log out
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmingReset}
        title="Delete every word?"
        message={`This will permanently remove all ${words.length} words in your dictionary. This can't be undone.`}
        confirmLabel={isResetting ? 'Deleting…' : 'Delete everything'}
        onConfirm={handleResetCollection}
        onCancel={() => setConfirmingReset(false)}
      />
    </div>
  );
}
