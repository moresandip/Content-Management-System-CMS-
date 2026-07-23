import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, ArrowLeft, PlusCircle } from 'lucide-react';

const NotFoundPage = ({ requestedSlug }) => {
  return (
    <div className="py-20 text-center space-y-6 max-w-md mx-auto font-sans">
      <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto">
        <FileQuestion className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold font-outfit text-white">404 - Page Not Found</h2>
        <p className="text-xs text-slate-400">
          The requested page <code className="text-emerald-400 font-mono">/{requestedSlug || ''}</code> could not be found in the Headless CMS database.
        </p>
      </div>

      <div className="pt-4 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>

        <a
          href="http://localhost:3001/editor/new"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold inline-flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create this Page in CMS</span>
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
