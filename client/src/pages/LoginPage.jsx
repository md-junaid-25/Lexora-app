import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(form);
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
        <h1 className="mt-8 font-display text-2xl font-semibold text-ink dark:text-paper">Welcome back</h1>
        <p className="mt-1 text-sm text-slate dark:text-paper/60">Log in to keep building your dictionary.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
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
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full rounded-md border border-paper-dim bg-white px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none dark:border-white/10 dark:bg-night-dim dark:text-paper"
            />
          </label>

          {error && <p className="text-sm text-brick">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-60 dark:bg-bloom"
          >
            {isSubmitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate dark:text-paper/60">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-teal hover:underline">
            Sign up
          </Link>
        </p>

        <p className="mt-3 rounded-md bg-paper-dim px-3 py-2 text-center font-mono text-xs text-slate dark:bg-white/10 dark:text-paper/60">
          Demo login: demo@lexora.app / demo1234
        </p>
      </div>
    </div>
  );
}
