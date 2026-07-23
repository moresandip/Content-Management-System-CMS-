import React from 'react';
import { Zap, Shield, FileCode2, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 mt-20 py-12 text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center">
                <Zap className="w-4 h-4 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="font-bold font-outfit text-lg text-white">RenewCred CMS</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Headless Content Management System designed for dynamic content blocks, nested lists, LaTeX mathematical verification models, and responsive technical documentation.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Architecture Stack</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Node.js & Express.js REST API
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                MongoDB Mongoose Block Schemas
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                React + Redux Toolkit State Engine
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                KaTeX LaTeX Formula Parser
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Security & Specs</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>JWT Bearer Authorization</li>
              <li>Bcrypt Password Salting</li>
              <li>Dockerized Monorepo</li>
              <li>ISO 14064-2 Math Verification</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} RenewCred. All content rendered dynamically from Express CMS database.</p>
          <p className="flex items-center gap-1">
            Built with engineering excellence for RenewCred Assignment
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
