import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, Link } from 'react-router-dom';
import { fetchNavPages } from '../store/slices/publicPagesSlice';
import { Zap, ExternalLink, ShieldCheck, Cpu } from 'lucide-react';

const Header = () => {
  const dispatch = useDispatch();
  const { navPages } = useSelector((state) => state.publicPages);

  useEffect(() => {
    dispatch(fetchNavPages());
  }, [dispatch]);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-transform duration-300">
            <Zap className="w-6 h-6 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-bold font-outfit text-xl tracking-tight text-white flex items-center gap-2">
              RenewCred <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">Clean Tech</span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium">Headless CMS Integration</p>
          </div>
        </Link>

        {/* Dynamic Navigation Links fetched from CMS API */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`
            }
          >
            Home
          </NavLink>

          {navPages
            .filter((p) => p.slug !== 'home')
            .map((page) => (
              <NavLink
                key={page._id}
                to={`/${page.slug}`}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md shadow-emerald-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`
                }
              >
                {page.title.split(' ')[0]} {page.title.split(' ')[1] || ''}
              </NavLink>
            ))}
        </nav>

        {/* Admin Dashboard Entry Link */}
        <div className="flex items-center gap-3">
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Admin CMS Dashboard</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
