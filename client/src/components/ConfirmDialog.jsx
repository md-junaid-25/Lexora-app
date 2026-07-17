export default function ConfirmDialog({ open, title, message, confirmLabel = 'Confirm', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-sm rounded-lg bg-paper p-6 shadow-card dark:bg-night-dim">
        <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">{title}</h2>
        <p className="mt-2 text-sm text-slate dark:text-paper/60">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-md px-4 py-2 text-sm font-medium text-slate hover:bg-paper-dim dark:text-paper/60 dark:hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-md bg-brick px-4 py-2 text-sm font-medium text-paper hover:opacity-90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
