import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const GridBlockEditor = ({ data, onChange }) => {
  const items = Array.isArray(data.items) ? data.items : [];

  const handleItemChange = (idx, field, value) => {
    const updated = [...items];
    updated[idx] = { ...updated[idx], [field]: value };
    onChange({ ...data, items: updated });
  };

  const handleAddItem = () => {
    onChange({
      ...data,
      items: [...items, { title: 'Feature Title', description: 'Feature details...', icon: 'Zap', tag: 'New' }]
    });
  };

  const handleRemoveItem = (idx) => {
    onChange({ ...data, items: items.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Grid Section Header</label>
          <input
            type="text"
            value={data.title || ''}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="Grid Header Title"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Grid Subtitle</label>
          <input
            type="text"
            value={data.description || ''}
            onChange={(e) => onChange({ ...data, description: e.target.value })}
            placeholder="Brief overview of features..."
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-400">Feature Cards List ({items.length})</label>
          <button
            type="button"
            onClick={handleAddItem}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 flex items-center gap-1"
          >
            <Plus className="w-3 h-3" />
            <span>Add Feature Card</span>
          </button>
        </div>

        {items.map((item, idx) => (
          <div key={idx} className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400">Card #{idx + 1}</span>
              <button
                type="button"
                onClick={() => handleRemoveItem(idx)}
                className="p-1 hover:text-rose-400 text-slate-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <input
                type="text"
                value={item.title || ''}
                onChange={(e) => handleItemChange(idx, 'title', e.target.value)}
                placeholder="Title"
                className="px-2.5 py-1 rounded glass-input text-xs"
              />
              <input
                type="text"
                value={item.icon || 'Zap'}
                onChange={(e) => handleItemChange(idx, 'icon', e.target.value)}
                placeholder="Icon Name (e.g. Shield, Blocks, Zap)"
                className="px-2.5 py-1 rounded glass-input text-xs font-mono"
              />
              <input
                type="text"
                value={item.tag || ''}
                onChange={(e) => handleItemChange(idx, 'tag', e.target.value)}
                placeholder="Badge Tag (e.g. Core, Math)"
                className="px-2.5 py-1 rounded glass-input text-xs"
              />
            </div>
            <textarea
              rows={2}
              value={item.description || ''}
              onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
              placeholder="Card description text..."
              className="w-full px-2.5 py-1 rounded glass-input text-xs"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GridBlockEditor;
