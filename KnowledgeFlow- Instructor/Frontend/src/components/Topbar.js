import React from 'react';

export default function Topbar({ user, onLogout }) {
  return (
    <header className="h-[72px] w-full sticky top-0 z-50 bg-[#f8f9fd] flex items-center justify-between px-8 no-border">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
          <input className="w-full bg-surface-container-low border-none rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary-fixed/40 transition-all text-sm outline-none" placeholder="Search courses..." type="text"/>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button onClick={() => window.location.href = '/create-course'} className="bg-primary hover:bg-primary-dim text-white px-5 py-2 rounded-xl text-sm font-semibold active:scale-95 transition-transform flex items-center gap-2 text-nowrap"><span className="material-symbols-outlined text-[18px]">add</span>Create Course</button>
        <div className="flex items-center gap-4 text-on-surface-variant">
          <span className="material-symbols-outlined cursor-pointer hover:bg-surface-container-low p-2 rounded-full transition-colors">notifications</span>
          <span className="material-symbols-outlined cursor-pointer hover:bg-surface-container-low p-2 rounded-full transition-colors">help</span>
          <div className="flex items-center gap-2 cursor-pointer group" onClick={onLogout} title="Logout">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-bold text-white text-sm">
                {user?.username?.[0]?.toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
