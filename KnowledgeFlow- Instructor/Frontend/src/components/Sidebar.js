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
        <button type="button" onClick={() => navigate('/dashboard')} className={`${location.pathname === '/dashboard' || location.pathname === '/' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} w-full text-left flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">dashboard</span>
          <span className="font-medium text-[0.9375rem]">Dashboard</span>
        </button>
        <button type="button" onClick={() => navigate('/create-course')} className={`${location.pathname === '/create-course' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} w-full text-left flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">add_circle</span>
          <span className="font-medium text-[0.9375rem]">Create Course</span>
        </button>
        <button type="button" onClick={() => navigate('/dashboard')} className={`${location.pathname === '/dashboard' || location.pathname === '/' ? 'bg-[#E9EDFF] text-[#3E4DAA] border-l-[3px] border-[#3E4DAA]' : 'text-[#2d3339] opacity-70 hover:bg-[#E9EDFF]/50'} w-full text-left flex items-center py-3 px-6 group cursor-pointer transition-all`}>
          <span className="material-symbols-outlined mr-3">video_library</span>
          <span className="font-medium text-[0.9375rem]">My Courses</span>
        </button>
      </nav>
    </aside>
  );
}
