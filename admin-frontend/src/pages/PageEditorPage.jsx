import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchPageById, createPage, updatePage, clearCurrentPage, clearPageMessages } from '../store/slices/pagesSlice';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import HeaderBlockEditor from '../components/BlockEditors/HeaderBlockEditor';
import ParagraphBlockEditor from '../components/BlockEditors/ParagraphBlockEditor';
import ListBlockEditor from '../components/BlockEditors/ListBlockEditor';
import TableBlockEditor from '../components/BlockEditors/TableBlockEditor';
import EquationBlockEditor from '../components/BlockEditors/EquationBlockEditor';
import HeroBlockEditor from '../components/BlockEditors/HeroBlockEditor';
import GridBlockEditor from '../components/BlockEditors/GridBlockEditor';
import TechDocBlockEditor from '../components/BlockEditors/TechDocBlockEditor';
import {
  Save,
  ArrowLeft,
  Plus,
  ArrowUp,
  ArrowDown,
  Trash2,
  Heading,
  AlignLeft,
  List as ListIcon,
  Table as TableIcon,
  Calculator,
  Zap,
  Grid,
  Code,
  Eye,
  CheckCircle2
} from 'lucide-react';

const PageEditorPage = () => {
  const { id } = useParams();
  const isNew = id === 'new' || !id;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentPage, isLoading, isSaving, error, successMessage } = useSelector((state) => state.pages);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [blocks, setBlocks] = useState([]);
  const [activeTab, setActiveTab] = useState('builder'); // 'builder' or 'preview'

  useEffect(() => {
    dispatch(clearPageMessages());
    if (!isNew && id) {
      dispatch(fetchPageById(id));
    } else {
      dispatch(clearCurrentPage());
      setTitle('New Dynamic Page');
      setSlug(`page-${Date.now().toString().slice(-4)}`);
      setDescription('');
      setIsPublished(true);
      setBlocks([
        {
          type: 'header',
          order: 0,
          data: { text: 'New Page Headline', level: 1 }
        },
        {
          type: 'paragraph',
          order: 1,
          data: { text: 'Welcome to this page built with block schema.' }
        }
      ]);
    }
  }, [id, isNew, dispatch]);

  useEffect(() => {
    if (!isNew && currentPage) {
      setTitle(currentPage.title || '');
      setSlug(currentPage.slug || '');
      setDescription(currentPage.description || '');
      setIsPublished(currentPage.isPublished !== undefined ? currentPage.isPublished : true);
      setBlocks(currentPage.blocks || []);
    }
  }, [currentPage, isNew]);

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (isNew) {
      setSlug(val.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
    }
  };

  const handleAddBlock = (type) => {
    const defaultDataMap = {
      header: { text: 'Heading Section', level: 2 },
      paragraph: { text: 'Paragraph content...' },
      list: { style: 'bullet', items: ['First list item', 'Second list item'] },
      table: { caption: 'Data Table', headers: ['Column 1', 'Column 2'], rows: [['Value 1', 'Value 2']] },
      equation: { title: 'Mathematical Equation', equation: 'f(x) = \\int_{-\\infty}^{\\infty} e^{-x^2} dx', displayMode: true },
      hero: { title: 'Hero Banner Title', subtitle: 'Hero subtitle...', badge: 'NEW', ctaText: 'Action', ctaLink: '#', stats: [] },
      grid: { title: 'Feature Grid', description: 'Features', items: [{ title: 'Feature 1', description: 'Details', icon: 'Zap', tag: 'Core' }] },
      tech_doc: { title: 'API Specification', language: 'json', codeSnippet: '{\n  "status": "success"\n}', notes: ['Endpoint notes'] }
    };

    const newBlock = {
      type,
      order: blocks.length,
      data: defaultDataMap[type] || {}
    };

    setBlocks([...blocks, newBlock]);
  };

  const handleUpdateBlockData = (index, newData) => {
    const updated = [...blocks];
    updated[index] = { ...updated[index], data: newData };
    setBlocks(updated);
  };

  const handleMoveBlock = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;
    const updated = [...blocks];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    // re-index order
    const reordered = updated.map((b, idx) => ({ ...b, order: idx }));
    setBlocks(reordered);
  };

  const handleRemoveBlock = (index) => {
    const updated = blocks.filter((_, idx) => idx !== index).map((b, idx) => ({ ...b, order: idx }));
    setBlocks(updated);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      slug,
      description,
      isPublished,
      blocks
    };

    if (isNew) {
      try {
        const newPage = await dispatch(createPage(payload)).unwrap();
        if (newPage && newPage._id) {
          navigate(`/editor/${newPage._id}`, { replace: true });
        }
      } catch (err) {
        // Redux slice automatically handles error states, but we catch here to prevent unhandled promise rejections.
      }
    } else {
      dispatch(updatePage({ id, pageData: payload }));
    }
  };

  const renderBlockEditor = (block, index) => {
    switch (block.type) {
      case 'header':
        return <HeaderBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'paragraph':
        return <ParagraphBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'list':
        return <ListBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'table':
        return <TableBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'equation':
        return <EquationBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'hero':
        return <HeroBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'grid':
        return <GridBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      case 'tech_doc':
        return <TechDocBlockEditor data={block.data} onChange={(data) => handleUpdateBlockData(index, data)} />;
      default:
        return <div className="text-xs text-amber-400">Unknown block type: {block.type}</div>;
    }
  };

  const blockTypeOptions = [
    { type: 'header', label: 'Header', icon: Heading, color: 'text-amber-400' },
    { type: 'paragraph', label: 'Paragraph', icon: AlignLeft, color: 'text-blue-400' },
    { type: 'equation', label: 'LaTeX Equation', icon: Calculator, color: 'text-emerald-400' },
    { type: 'list', label: 'Nested List', icon: ListIcon, color: 'text-cyan-400' },
    { type: 'table', label: 'Data Table', icon: TableIcon, color: 'text-purple-400' },
    { type: 'hero', label: 'Hero Banner', icon: Zap, color: 'text-pink-400' },
    { type: 'grid', label: 'Feature Grid', icon: Grid, color: 'text-indigo-400' },
    { type: 'tech_doc', label: 'Tech Spec', icon: Code, color: 'text-teal-400' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-8 space-y-6 overflow-y-auto max-w-6xl mx-auto">
          {/* Header Action Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-xl font-bold font-outfit text-white">
                  {isNew ? 'Create New Page' : `Editing Page: ${title}`}
                </h1>
                <p className="text-xs text-slate-400 font-mono">
                  Slug: <span className="text-emerald-400">/{slug || 'untitled'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4 stroke-[2.5]" />
                <span>{isSaving ? 'Saving Changes...' : 'Save & Publish'}</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Page Meta Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Page Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Page Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={handleTitleChange}
                  placeholder="e.g. Carbon Verification Standard"
                  className="w-full px-3 py-2 rounded-xl glass-input text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">URL Slug</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. carbon-verification"
                  className="w-full px-3 py-2 rounded-xl glass-input text-sm font-mono text-emerald-400"
                />
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-300">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-emerald-500/20"
                  />
                  <span>Published & Visible on Public App</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Meta Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary for search engines and page header..."
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          {/* Block Add Selector Toolbar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Modular Content Blocks ({blocks.length})
              </h2>
              <span className="text-xs text-slate-500">Click to insert block at bottom</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {blockTypeOptions.map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => handleAddBlock(opt.type)}
                    className="p-2.5 rounded-xl glass-card hover:bg-slate-800/80 transition-all text-center flex flex-col items-center justify-center gap-1.5 border border-slate-800 hover:border-emerald-500/30 group"
                  >
                    <Icon className={`w-5 h-5 ${opt.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Blocks Sequence List */}
          <div className="space-y-4">
            {blocks.length === 0 ? (
              <div className="p-12 glass-card rounded-2xl border border-dashed border-slate-800 text-center text-slate-500 text-sm">
                No blocks added yet. Click one of the buttons above to insert your first content block.
              </div>
            ) : (
              blocks.map((block, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl border border-slate-800 p-5 space-y-4 relative group hover:border-slate-700 transition-colors"
                >
                  {/* Block Header Toolbar */}
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold flex items-center justify-center border border-emerald-500/20">
                        #{idx + 1}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-white">
                        {block.type.replace('_', ' ')} Block
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveBlock(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 border border-slate-800"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveBlock(idx, 1)}
                        disabled={idx === blocks.length - 1}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 border border-slate-800"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveBlock(idx)}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-slate-500 hover:text-rose-400 border border-slate-800"
                        title="Remove Block"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Block Specific Form Controls */}
                  {renderBlockEditor(block, idx)}
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default PageEditorPage;
