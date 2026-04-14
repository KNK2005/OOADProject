import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-[264px] h-screen sticky left-0 top-0 overflow-y-auto bg-[#f1f4f9] flex flex-col py-6 gap-2 tonal-shift-no-lines">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined">school</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#2d3339]">KnowledgeFlow</h1>
            <p className="text-xs text-on-surface-variant opacity-70">The Digital Sanctuary</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <button type="button" onClick={() => navigate('/dashboard')} className={`${location.pathname === '/dashboard' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} w-full text-left flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">dashboard</span>
          <span className="font-medium text-[0.9375rem]">Dashboard</span>
        </button>
        <button type="button" onClick={() => navigate('/learning')} className={`${location.pathname === '/learning' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} w-full text-left flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">school</span>
          <span className="font-medium text-[0.9375rem]">My Learning</span>
        </button>
      </nav>
    </aside>
  );
}


