import { NavLink } from 'react-router-dom';
import { Home, BookMarked, Brain, LineChart, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/app/home', label: 'Home', icon: Home },
  { to: '/app/words', label: 'My Words', icon: BookMarked },
  { to: '/app/review', label: 'Review', icon: Brain },
  { to: '/app/progress', label: 'Progress', icon: LineChart },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  const linkClasses = ({ isActive }) =>
    [
      'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
      isActive
        ? 'bg-ink text-paper dark:bg-bloom dark:text-paper'
        : 'text-slate hover:bg-paper-dim hover:text-ink dark:text-paper/60 dark:hover:bg-night-dim dark:hover:text-paper',
    ].join(' ');

  return (
    <aside className="flex w-full flex-col border-b border-paper-dim bg-paper px-4 py-3 dark:border-night-dim dark:bg-night md:h-full md:w-60 md:justify-between md:border-b-0 md:border-r md:py-6">
      <div className="flex items-center justify-between md:block">
        <div className="md:mb-8 md:px-2">
          <span className="font-display text-2xl italic text-ink dark:text-paper">Lexora</span>
          <p className="hidden font-mono text-[11px] uppercase tracking-widest text-slate dark:text-paper/50 md:mt-1 md:block">
            n. a personal dictionary
          </p>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-brick hover:bg-paper-dim dark:hover:bg-night-dim md:hidden"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>

      <nav className="mt-2 flex gap-1 overflow-x-auto md:mt-0 md:flex-col md:space-y-1 md:overflow-visible">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={linkClasses}>
            <link.icon className="h-4 w-4 shrink-0" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="hidden border-t border-paper-dim pt-4 dark:border-night-dim md:block">
        <p className="truncate px-2 text-sm font-medium text-ink dark:text-paper">{user?.name}</p>
        <p className="truncate px-2 text-xs text-slate dark:text-paper/50">{user?.email}</p>
        <button
          onClick={logout}
          className="mt-3 flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-brick hover:bg-paper-dim dark:hover:bg-night-dim"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </aside>
  );
}
