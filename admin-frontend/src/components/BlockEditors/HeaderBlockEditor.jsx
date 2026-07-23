import React from 'react';

const HeaderBlockEditor = ({ data, onChange }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-slate-400 mb-1">Header Text</label>
          <input
            type="text"
            value={data.text || ''}
            onChange={(e) => onChange({ ...data, text: e.target.value })}
            placeholder="Heading text..."
            className="w-full px-3 py-2 rounded-lg glass-input text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Level</label>
          <select
            value={data.level || 2}
            onChange={(e) => onChange({ ...data, level: parseInt(e.target.value, 10) })}
            className="w-full px-3 py-2 rounded-lg glass-input text-sm bg-slate-900"
          >
            <option value={1}>H1 (Main Title)</option>
            <option value={2}>H2 (Section Header)</option>
            <option value={3}>H3 (Sub-header)</option>
            <option value={4}>H4 (Minor)</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default HeaderBlockEditor;
