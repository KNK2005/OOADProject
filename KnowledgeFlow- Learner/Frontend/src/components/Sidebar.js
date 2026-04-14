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
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }} className={`${location.pathname === '/' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">dashboard</span>
          <span className="font-medium text-[0.9375rem]">Dashboard</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/discover'); }} className={`${location.pathname === '/discover' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">auto_stories</span>
          <span className="font-medium text-[0.9375rem]">Catalog</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/learning'); }} className={`${location.pathname === '/learning' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">school</span>
          <span className="font-medium text-[0.9375rem]">My Learning</span>
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-[#2d3339] flex items-center py-3 px-6 opacity-70 hover:bg-[#E9EDFF]/50 group cursor-pointer transition-all">
          <span className="material-symbols-outlined mr-3">group</span>
          <span className="font-medium text-[0.9375rem]">Instructors</span>
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-[#2d3339] flex items-center py-3 px-6 opacity-70 hover:bg-[#E9EDFF]/50 group cursor-pointer transition-all">
          <span className="material-symbols-outlined mr-3">help_outline</span>
          <span className="font-medium text-[0.9375rem]">Support</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/settings'); }} className={`${location.pathname === '/settings' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">settings</span>
          <span className="font-medium text-[0.9375rem]">Settings</span>
        </a>
      </nav>
      <div className="px-6 mt-auto">
        <div className="bg-primary-container/20 rounded-2xl p-4 text-center">
          <p className="text-xs font-semibold text-primary mb-3">Upgrade to Pro</p>
          <button className="w-full py-2 bg-primary text-white rounded-lg text-sm font-medium active:scale-95 transition-transform">Unlock All Courses</button>
        </div>
      </div>
    </aside>
  );
}


