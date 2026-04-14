import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useAuth from '../hooks/useAuth';

export default function Layout({ children }) {
  const { user, isLoading, logout } = useAuth();
  
  if (isLoading) return <div className="flex min-h-screen bg-surface text-on-surface items-center justify-center">Loading...</div>;
  if (!user) return null;

  return (
    <div className="flex h-screen bg-surface text-on-surface antialiased overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Topbar user={user} onLogout={logout} />
        {children}
      </main>
    </div>
  );
}
