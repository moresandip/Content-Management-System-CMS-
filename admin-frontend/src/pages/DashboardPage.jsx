import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchPages, deletePage } from '../store/slices/pagesSlice';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import {
  PlusCircle,
  FileText,
  Edit,
  Trash2,
  ExternalLink,
  Blocks,
  Globe,
  Layers,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: pages, isLoading, error, successMessage } = useSelector((state) => state.pages);

  useEffect(() => {
    dispatch(fetchPages());
  }, [dispatch]);

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete the page "${title}"?`)) {
      dispatch(deletePage(id));
    }
  };

  const totalBlocks = pages.reduce((acc, p) => acc + (p.blocks?.length || 0), 0);
  const publishedCount = pages.filter((p) => p.isPublished).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Top Banner Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold font-outfit text-white tracking-tight">Pages & Content Blocks Overview</h1>
              <p className="text-sm text-slate-400">Manage modular block layouts, formulas, and dynamic website pages.</p>
            </div>

            <Link
              to="/editor/new"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-semibold text-sm shadow-lg shadow-emerald-500/20 transition-all duration-200 inline-flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Create New Page</span>
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold uppercase tracking-wider">Total Pages</span>
                <FileText className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold font-outfit text-white">{pages.length}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold uppercase tracking-wider">Published Pages</span>
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>
              <p className="text-2xl font-bold font-outfit text-white">{publishedCount}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold uppercase tracking-wider">Active Content Blocks</span>
                <Blocks className="w-5 h-5 text-purple-400" />
              </div>
              <p className="text-2xl font-bold font-outfit text-white">{totalBlocks}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold uppercase tracking-wider">CMS System Health</span>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Express API Ready</span>
              </p>
            </div>
          </div>

          {successMessage && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Pages Data Table */}
          <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h2 className="font-bold text-base text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>All Managed Web Pages</span>
              </h2>
              <span className="text-xs text-slate-400">{pages.length} Pages Configured</span>
            </div>

            {isLoading ? (
              <div className="p-12 text-center text-slate-500 text-sm">Loading CMS pages...</div>
            ) : pages.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <FileText className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-slate-400 text-sm">No pages found in database.</p>
                <Link
                  to="/editor/new"
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:underline"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Create your first page</span>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-3.5 px-6">Page Title</th>
                      <th className="py-3.5 px-6">URL Slug</th>
                      <th className="py-3.5 px-6 text-center">Blocks</th>
                      <th className="py-3.5 px-6 text-center">Status</th>
                      <th className="py-3.5 px-6">Last Updated</th>
                      <th className="py-3.5 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-medium">
                    {pages.map((page) => (
                      <tr key={page._id} className="hover:bg-slate-900/40 transition-colors">
                        <td className="py-4 px-6 font-bold text-slate-100">
                          <Link to={`/editor/${page._id}`} className="hover:text-emerald-400 transition-colors">
                            {page.title}
                          </Link>
                          {page.description && (
                            <p className="text-[11px] font-normal text-slate-500 truncate max-w-xs">{page.description}</p>
                          )}
                        </td>

                        <td className="py-4 px-6 text-slate-400 font-mono">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-slate-800">
                            /{page.slug}
                          </span>
                        </td>

                        <td className="py-4 px-6 text-center">
                          <span className="px-2 py-1 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px]">
                            {page.blocks?.length || 0} blocks
                          </span>
                        </td>

                        <td className="py-4 px-6 text-center">
                          {page.isPublished ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              Published
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              Draft
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-6 text-slate-400 text-[11px]">
                          {new Date(page.updatedAt || Date.now()).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </td>

                        <td className="py-4 px-6 text-right space-x-2">
                          <Link
                            to={`/editor/${page._id}`}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 inline-flex items-center gap-1 border border-slate-700"
                            title="Edit Page Blocks"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </Link>

                          <a
                            href={`http://localhost:3000/${page.slug === 'home' ? '' : page.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 inline-flex items-center gap-1 border border-slate-700"
                            title="Preview on Public Website"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>

                          <button
                            onClick={() => handleDelete(page._id, page.title)}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 inline-flex items-center border border-slate-700"
                            title="Delete Page"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
