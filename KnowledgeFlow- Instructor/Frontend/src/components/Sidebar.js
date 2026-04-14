import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="w-64 h-full bg-[#f8f9fd] border-r border-[#dde3eb] flex flex-col hidden md:flex shrink-0">
      <div className="h-[72px] flex items-center px-6">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[20px]">school</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#2d3339]">KnowledgeFlow</h1>
            <p className="text-xs text-on-surface-variant opacity-70">Instructor Portal</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 mt-4">
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }} className={`${location.pathname === '/dashboard' || location.pathname === '/' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">dashboard</span>
          <span className="font-medium text-[0.9375rem]">Dashboard</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/create-course'); }} className={`${location.pathname === '/create-course' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">add_circle</span>
          <span className="font-medium text-[0.9375rem]">Create Course</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); /*navigate('/courses-managed');*/ }} className={`${location.pathname === '/courses-managed' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">video_library</span>
          <span className="font-medium text-[0.9375rem]">My Courses</span>
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-[#2d3339] flex items-center py-3 px-6 opacity-70 hover:bg-[#E9EDFF]/50 group cursor-pointer transition-all">
          <span className="material-symbols-outlined mr-3">insights</span>
          <span className="font-medium text-[0.9375rem]">Analytics</span>
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-[#2d3339] flex items-center py-3 px-6 opacity-70 hover:bg-[#E9EDFF]/50 group cursor-pointer transition-all">
          <span className="material-symbols-outlined mr-3">settings</span>
          <span className="font-medium text-[0.9375rem]">Settings</span>
        </a>
      </nav>
      <div className="px-6 pb-6 mt-auto">
        <div className="bg-primary-container/20 rounded-2xl p-4 text-center">
          <p className="text-xs font-semibold text-primary mb-3">Host Live Sessions</p>
          <button className="w-full py-2 bg-primary text-white rounded-lg text-sm font-medium active:scale-95 transition-transform">Go Live</button>
        </div>
      </div>
    </aside>
  );
}
