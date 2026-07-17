import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await register(form);
      navigate('/app/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 dark:bg-night">
      <div className="w-full max-w-sm">
        <Link to="/" className="font-display text-2xl italic text-ink dark:text-paper">
          Lexora
        </Link>
        <h1 className="mt-8 font-display text-2xl font-semibold text-ink dark:text-paper">Start your dictionary</h1>
        <p className="mt-1 text-sm text-slate dark:text-paper/60">It takes less than a minute.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block text-sm font-medium text-ink dark:text-paper">
            Name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night-dim dark:text-paper"
            />
          </label>

          <label className="block text-sm font-medium text-ink dark:text-paper">
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night-dim dark:text-paper"
            />
          </label>

          <label className="block text-sm font-medium text-ink dark:text-paper">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night-dim dark:text-paper"
            />
            <span className="mt-1 block text-xs text-slate dark:text-paper/50">At least 6 characters.</span>
          </label>

          {error && <p className="text-sm text-brick">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-60 dark:bg-bloom"
          >
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate dark:text-paper/60">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-teal hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
