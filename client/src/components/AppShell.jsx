import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { WordsProvider } from '../context/WordsContext.jsx';

export default function AppShell() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-paper font-mono text-sm text-slate">
        Loading Lexora…
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <WordsProvider>
      <div className="flex min-h-screen flex-col bg-paper dark:bg-night md:flex-row">
        <Sidebar />
        <main className="flex-1 px-4 py-6 md:px-10 md:py-10">
          <div className="mx-auto max-w-4xl">
            <Outlet />
          </div>
        </main>
      </div>
    </WordsProvider>
  );
}
