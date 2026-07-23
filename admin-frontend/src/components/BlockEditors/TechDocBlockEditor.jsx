import React from 'react';
import { Plus, Trash2, Code } from 'lucide-react';

const TechDocBlockEditor = ({ data, onChange }) => {
  const notes = Array.isArray(data.notes) ? data.notes : [];

  const handleNoteChange = (idx, value) => {
    const updated = [...notes];
    updated[idx] = value;
    onChange({ ...data, notes: updated });
  };

  const handleAddNote = () => {
    onChange({ ...data, notes: [...notes, 'New technical note or constraint'] });
  };

  const handleRemoveNote = (idx) => {
    onChange({ ...data, notes: notes.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-400 mb-1">Documentation Block Title</label>
          <input
            type="text"
            value={data.title || ''}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="e.g. BlockRenderer.jsx Component API Contract"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Language</label>
          <input
            type="text"
            value={data.language || 'javascript'}
            onChange={(e) => onChange({ ...data, language: e.target.value })}
            placeholder="javascript, bash, json"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs font-mono"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-1">Code Snippet / Technical Spec Payload</label>
        <textarea
          rows={6}
          value={data.codeSnippet || ''}
          onChange={(e) => onChange({ ...data, codeSnippet: e.target.value })}
          placeholder="// Enter source code or API payload here..."
          className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono bg-slate-950 text-emerald-400 leading-relaxed"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-400">Technical Notes & Constraints</label>
          <button
            type="button"
            onClick={handleAddNote}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 flex items-center gap-1"
          >
            <Plus className="w-3 h-3" />
            <span>Add Note</span>
          </button>
        </div>
        {notes.map((note, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="text-xs text-purple-400 font-mono">▸</span>
            <input
              type="text"
              value={note}
              onChange={(e) => handleNoteChange(idx, e.target.value)}
              className="flex-1 px-3 py-1 rounded glass-input text-xs"
              placeholder="Technical note..."
            />
            <button
              type="button"
              onClick={() => handleRemoveNote(idx)}
              className="p-1 hover:text-rose-400 text-slate-500"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechDocBlockEditor;
