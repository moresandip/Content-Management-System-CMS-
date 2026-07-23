import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, PlusCircle, Settings, ShieldCheck, Database, Layers } from 'lucide-react';

const Sidebar = () => {
  const links = [
    { to: '/', label: 'Pages Overview', icon: LayoutDashboard },
    { to: '/editor/new', label: 'Create New Page', icon: PlusCircle },
  ];

  return (
    <aside className="w-64 bg-slate-900/60 border-r border-slate-800 flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Content Navigation</p>
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Supported Blocks</p>
          <div className="px-3 space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>LaTeX Equations ($ / $$)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Nested List Hierarchy</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span>Structured Data Tables</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span>Hero & Grid Sections</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              <span>Technical API Specs</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Production Security</span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          JWT token signed with 7-day expiry. Password protected with bcrypt rounds.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
