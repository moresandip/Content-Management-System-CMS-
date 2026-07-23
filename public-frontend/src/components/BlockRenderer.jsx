import React, { useState } from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Zap,
  Calculator,
  Search,
  CheckCircle2,
  Copy,
  Check,
  Code,
  List as ListIcon,
  Table as TableIcon,
  Shield,
  Blocks,
  ListTree,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

const IconMap = {
  Zap,
  Calculator,
  Shield,
  Blocks,
  ListTree,
  Code,
  CheckCircle2
};

// Helper function to render text containing inline LaTeX syntax like $E=mc^2$
const TextWithInlineMath = ({ text = '' }) => {
  if (!text) return null;
  // Split string by single $ delimiter
  const parts = text.split('$');
  if (parts.length <= 1) return <span>{text}</span>;

  return (
    <span>
      {parts.map((part, index) => {
        // Even indices are plain text, odd indices are LaTeX math formulas
        if (index % 2 === 0) {
          return <span key={index}>{part}</span>;
        } else {
          return (
            <span key={index} className="inline-block px-1 font-mono text-emerald-300">
              <InlineMath math={part} />
            </span>
          );
        }
      })}
    </span>
  );
};

const BlockRenderer = ({ blocks = [] }) => {
  const [tableSearchMap, setTableSearchMap] = useState({});
  const [copiedCodeId, setCopiedCodeId] = useState(null);

  if (!blocks || blocks.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 text-sm glass-card rounded-2xl">
        No content blocks available for this page.
      </div>
    );
  }

  // Sort blocks by order property
  const sortedBlocks = [...blocks].sort((a, b) => (a.order || 0) - (b.order || 0));

  const handleCopyCode = (id, codeText) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleTableSearchChange = (blockId, value) => {
    setTableSearchMap((prev) => ({ ...prev, [blockId]: value }));
  };

  return (
    <div className="space-y-10 font-sans">
      {sortedBlocks.map((block, idx) => {
        const key = block._id || idx;

        switch (block.type) {
          case 'hero': {
            const { title, subtitle, ctaText, ctaLink, badge, stats } = block.data;
            return (
              <div key={key} className="relative py-12 px-6 rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 overflow-hidden shadow-2xl space-y-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                
                {badge && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold text-emerald-400">
                    <span>{badge}</span>
                  </div>
                )}

                <div className="space-y-4 max-w-3xl">
                  <h1 className="text-4xl sm:text-5xl font-extrabold font-outfit tracking-tight text-white leading-tight">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                      {subtitle}
                    </p>
                  )}
                </div>

                {ctaText && (
                  <div>
                    <a
                      href={ctaLink || '#'}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all duration-200"
                    >
                      <span>{ctaText}</span>
                      <ChevronRight className="w-4 h-4 stroke-[3]" />
                    </a>
                  </div>
                )}

                {stats && stats.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
                    {stats.map((s, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        <p className="text-2xl sm:text-3xl font-extrabold font-outfit text-white tracking-tight">
                          {s.value}
                        </p>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          case 'header': {
            const { text, level } = block.data;
            if (level === 1) {
              return (
                <h1 key={key} className="text-3xl sm:text-4xl font-extrabold font-outfit text-white tracking-tight pb-2 border-b border-slate-800">
                  {text}
                </h1>
              );
            } else if (level === 3) {
              return (
                <h3 key={key} className="text-xl font-bold font-outfit text-emerald-400 tracking-tight pt-2">
                  {text}
                </h3>
              );
            } else if (level === 4) {
              return (
                <h4 key={key} className="text-lg font-semibold font-outfit text-slate-200 pt-1">
                  {text}
                </h4>
              );
            }
            return (
              <h2 key={key} className="text-2xl sm:text-3xl font-bold font-outfit text-white tracking-tight pt-4 flex items-center gap-2">
                <span className="w-2 h-6 rounded-full bg-emerald-500" />
                <span>{text}</span>
              </h2>
            );
          }

          case 'paragraph': {
            const { text } = block.data;
            return (
              <p key={key} className="text-base text-slate-300 leading-relaxed font-normal">
                <TextWithInlineMath text={text} />
              </p>
            );
          }

          case 'equation': {
            const { title, equation, displayMode, explanation } = block.data;
            return (
              <div key={key} className="my-6 p-6 rounded-2xl glass-card border border-emerald-500/30 space-y-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                      <Calculator className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-100 font-outfit">
                      {title || 'Mathematical Formula'}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    LaTeX Engine
                  </span>
                </div>

                <div className="py-4 px-6 rounded-xl bg-slate-950/90 border border-slate-800 text-center overflow-x-auto text-emerald-300">
                  {displayMode !== false ? (
                    <BlockMath math={equation || ''} />
                  ) : (
                    <InlineMath math={equation || ''} />
                  )}
                </div>

                {explanation && (
                  <p className="text-xs text-slate-400 leading-relaxed font-mono bg-slate-900/50 p-3 rounded-lg border border-slate-800/80">
                    <span className="text-emerald-400 font-bold">Notation & Parameters: </span>
                    <TextWithInlineMath text={explanation} />
                  </p>
                )}
              </div>
            );
          }

          case 'list': {
            const { style, items } = block.data;
            const isNumbered = style === 'numbered';
            const listItems = Array.isArray(items) ? items : [];

            return (
              <div key={key} className="my-4">
                {isNumbered ? (
                  <ol className="space-y-2.5 pl-2">
                    {listItems.map((item, iIdx) => {
                      const itemText = typeof item === 'object' ? item.text : item;
                      const subItems = typeof item === 'object' && Array.isArray(item.subItems) ? item.subItems : [];

                      return (
                        <li key={iIdx} className="space-y-1.5">
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-emerald-500/20 mt-0.5">
                              {iIdx + 1}
                            </span>
                            <div className="text-sm text-slate-200 leading-relaxed pt-0.5">
                              <TextWithInlineMath text={itemText} />
                            </div>
                          </div>

                          {/* Render Sub-items */}
                          {subItems.length > 0 && (
                            <ul className="ml-9 pl-4 border-l border-slate-800 space-y-1.5 my-1.5">
                              {subItems.map((sub, sIdx) => (
                                <li key={sIdx} className="text-xs text-slate-300 flex items-start gap-2">
                                  <span className="text-emerald-400 font-mono">▸</span>
                                  <span><TextWithInlineMath text={sub} /></span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                ) : (
                  <ul className="space-y-2.5 pl-2">
                    {listItems.map((item, iIdx) => {
                      const itemText = typeof item === 'object' ? item.text : item;
                      const subItems = typeof item === 'object' && Array.isArray(item.subItems) ? item.subItems : [];

                      return (
                        <li key={iIdx} className="space-y-1.5">
                          <div className="flex items-start gap-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 mt-2" />
                            <div className="text-sm text-slate-200 leading-relaxed">
                              <TextWithInlineMath text={itemText} />
                            </div>
                          </div>

                          {subItems.length > 0 && (
                            <ul className="ml-6 pl-4 border-l border-slate-800 space-y-1.5 my-1.5">
                              {subItems.map((sub, sIdx) => (
                                <li key={sIdx} className="text-xs text-slate-300 flex items-start gap-2">
                                  <span className="text-emerald-400 font-mono">▸</span>
                                  <span><TextWithInlineMath text={sub} /></span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          }

          case 'table': {
            const { headers, rows, caption } = block.data;
            const searchVal = (tableSearchMap[key] || '').toLowerCase();

            const tableHeaders = Array.isArray(headers) ? headers : [];
            const tableRows = Array.isArray(rows) ? rows : [];

            const filteredRows = tableRows.filter((r) =>
              r.some((cell) => String(cell).toLowerCase().includes(searchVal))
            );

            return (
              <div key={key} className="my-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {caption && (
                    <h4 className="font-bold text-sm text-slate-200 flex items-center gap-2 font-outfit">
                      <TableIcon className="w-4 h-4 text-emerald-400" />
                      <span>{caption}</span>
                    </h4>
                  )}

                  {/* Table Search Bar */}
                  <div className="relative max-w-xs ml-auto">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Filter table rows..."
                      value={tableSearchMap[key] || ''}
                      onChange={(e) => handleTableSearchChange(key, e.target.value)}
                      className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none w-full"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto rounded-2xl glass-card border border-slate-800 shadow-lg">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/90 text-emerald-400 font-bold uppercase tracking-wider border-b border-slate-800">
                      <tr>
                        {tableHeaders.map((h, hIdx) => (
                          <th key={hIdx} className="py-3 px-5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {filteredRows.length === 0 ? (
                        <tr>
                          <td colSpan={tableHeaders.length || 1} className="py-6 text-center text-slate-500">
                            No matching data rows found.
                          </td>
                        </tr>
                      ) : (
                        filteredRows.map((r, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-900/50 transition-colors">
                            {r.map((cell, cIdx) => (
                              <td key={cIdx} className="py-3.5 px-5 text-slate-200">
                                {cell.includes('Verified') ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    <CheckCircle2 className="w-3 h-3" />
                                    {cell}
                                  </span>
                                ) : (
                                  cell
                                )}
                              </td>
                            ))}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          }

          case 'grid': {
            const { title, description, items } = block.data;
            const gridItems = Array.isArray(items) ? items : [];

            return (
              <div key={key} className="my-8 space-y-6">
                {(title || description) && (
                  <div className="space-y-1 text-center max-w-2xl mx-auto">
                    {title && <h3 className="text-2xl font-bold font-outfit text-white">{title}</h3>}
                    {description && <p className="text-sm text-slate-400">{description}</p>}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {gridItems.map((gItem, gIdx) => {
                    const Icon = IconMap[gItem.icon] || Zap;
                    return (
                      <div
                        key={gIdx}
                        className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 space-y-3 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform">
                            <Icon className="w-5 h-5" />
                          </div>
                          {gItem.tag && (
                            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                              {gItem.tag}
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-base font-outfit text-white group-hover:text-emerald-400 transition-colors">
                          {gItem.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {gItem.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          }

          case 'tech_doc': {
            const { title, language, codeSnippet, notes } = block.data;
            const techNotes = Array.isArray(notes) ? notes : [];

            return (
              <div key={key} className="my-6 rounded-2xl glass-card border border-slate-800 overflow-hidden shadow-xl space-y-0">
                <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold text-xs text-slate-200 font-mono">
                      {title || 'Technical Specification'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                      {language || 'code'}
                    </span>
                    <button
                      onClick={() => handleCopyCode(key, codeSnippet)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700 flex items-center gap-1 text-[11px]"
                      title="Copy code"
                    >
                      {copiedCodeId === key ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 overflow-x-auto">
                  <pre className="text-xs font-mono text-emerald-300 leading-relaxed">
                    <code>{codeSnippet}</code>
                  </pre>
                </div>

                {techNotes.length > 0 && (
                  <div className="p-4 bg-slate-900/50 border-t border-slate-800 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Implementation Constraints & Notes:</p>
                    <ul className="space-y-1">
                      {techNotes.map((note, nIdx) => (
                        <li key={nIdx} className="text-xs text-slate-300 flex items-start gap-2 font-mono">
                          <span className="text-cyan-400">▸</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          }

          default:
            return (
              <div key={key} className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
                Unsupported block format: {block.type}
              </div>
            );
        }
      })}
    </div>
  );
};

export default BlockRenderer;
