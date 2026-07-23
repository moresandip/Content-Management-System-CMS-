import React from 'react';
import { Plus, Trash2, ListOrdered, List as ListIcon, CornerDownRight } from 'lucide-react';

const ListBlockEditor = ({ data, onChange }) => {
  const style = data.style || 'bullet';
  const items = Array.isArray(data.items) ? data.items : [];

  const handleStyleChange = (newStyle) => {
    onChange({ ...data, style: newStyle });
  };

  const handleItemChange = (index, value) => {
    const updated = [...items];
    if (typeof updated[index] === 'object') {
      updated[index] = { ...updated[index], text: value };
    } else {
      updated[index] = value;
    }
    onChange({ ...data, items: updated });
  };

  const handleAddItem = () => {
    onChange({ ...data, items: [...items, 'New list item'] });
  };

  const handleRemoveItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    onChange({ ...data, items: updated });
  };

  const handleAddSubItem = (index) => {
    const updated = [...items];
    let current = updated[index];
    if (typeof current !== 'object') {
      current = { text: String(current), subItems: [] };
    }
    const sub = current.subItems || [];
    current.subItems = [...sub, 'Nested sub-item'];
    updated[index] = current;
    onChange({ ...data, items: updated });
  };

  const handleSubItemChange = (parentIdx, subIdx, value) => {
    const updated = [...items];
    let parent = updated[parentIdx];
    if (typeof parent === 'object' && parent.subItems) {
      const updatedSub = [...parent.subItems];
      updatedSub[subIdx] = value;
      parent.subItems = updatedSub;
      updated[parentIdx] = parent;
      onChange({ ...data, items: updated });
    }
  };

  const handleRemoveSubItem = (parentIdx, subIdx) => {
    const updated = [...items];
    let parent = updated[parentIdx];
    if (typeof parent === 'object' && parent.subItems) {
      parent.subItems = parent.subItems.filter((_, i) => i !== subIdx);
      updated[parentIdx] = parent;
      onChange({ ...data, items: updated });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-400">List Style</label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleStyleChange('bullet')}
            className={`px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              style === 'bullet'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <ListIcon className="w-3.5 h-3.5" />
            <span>Bullet</span>
          </button>
          <button
            type="button"
            onClick={() => handleStyleChange('numbered')}
            className={`px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              style === 'numbered'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Numbered</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const itemText = typeof item === 'object' ? item.text : item;
          const subItems = typeof item === 'object' && Array.isArray(item.subItems) ? item.subItems : [];

          return (
            <div key={idx} className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-emerald-400 w-5">
                  {style === 'numbered' ? `${idx + 1}.` : '•'}
                </span>
                <input
                  type="text"
                  value={itemText}
                  onChange={(e) => handleItemChange(idx, e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-md glass-input text-sm"
                  placeholder="List item..."
                />
                <button
                  type="button"
                  onClick={() => handleAddSubItem(idx)}
                  className="px-2 py-1 rounded text-[11px] bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 flex items-center gap-1"
                  title="Add nested child list item"
                >
                  <CornerDownRight className="w-3 h-3" />
                  <span>Sub-item</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="p-1.5 rounded hover:bg-rose-500/20 text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Nested Sub-items */}
              {subItems.length > 0 && (
                <div className="ml-8 pl-3 border-l-2 border-slate-800 space-y-2 pt-1">
                  {subItems.map((sub, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2">
                      <span className="text-xs text-cyan-400 font-mono">└─</span>
                      <input
                        type="text"
                        value={sub}
                        onChange={(e) => handleSubItemChange(idx, sIdx, e.target.value)}
                        className="flex-1 px-2.5 py-1 rounded glass-input text-xs"
                        placeholder="Nested item..."
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveSubItem(idx, sIdx)}
                        className="p-1 rounded hover:bg-rose-500/20 text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleAddItem}
        className="w-full py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs font-medium text-emerald-400 border border-dashed border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Add List Item</span>
      </button>
    </div>
  );
};

export default ListBlockEditor;
