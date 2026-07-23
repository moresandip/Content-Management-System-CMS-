import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const HeroBlockEditor = ({ data, onChange }) => {
  const stats = Array.isArray(data.stats) ? data.stats : [];

  const handleStatChange = (idx, field, value) => {
    const updated = [...stats];
    updated[idx] = { ...updated[idx], [field]: value };
    onChange({ ...data, stats: updated });
  };

  const handleAddStat = () => {
    onChange({ ...data, stats: [...stats, { label: 'Metric', value: '100+' }] });
  };

  const handleRemoveStat = (idx) => {
    onChange({ ...data, stats: stats.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Badge Tagline</label>
          <input
            type="text"
            value={data.badge || ''}
            onChange={(e) => onChange({ ...data, badge: e.target.value })}
            placeholder="⚡ Headless CMS Powered"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Hero Title</label>
          <input
            type="text"
            value={data.title || ''}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="Main Catchy Headline"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-1">Hero Subtitle</label>
        <textarea
          rows={2}
          value={data.subtitle || ''}
          onChange={(e) => onChange({ ...data, subtitle: e.target.value })}
          placeholder="Descriptive subheadline..."
          className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">CTA Button Text</label>
          <input
            type="text"
            value={data.ctaText || ''}
            onChange={(e) => onChange({ ...data, ctaText: e.target.value })}
            placeholder="Get Started"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">CTA Target Link / Slug</label>
          <input
            type="text"
            value={data.ctaLink || ''}
            onChange={(e) => onChange({ ...data, ctaLink: e.target.value })}
            placeholder="/carbon-calculator"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-xs font-semibold text-slate-400">Hero Metrics / Counters</label>
          <button
            type="button"
            onClick={handleAddStat}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 flex items-center gap-1"
          >
            <Plus className="w-3 h-3" />
            <span>Add Metric</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {stats.map((s, idx) => (
            <div key={idx} className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={s.value || ''}
                onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                placeholder="Value (e.g. $1.2B)"
                className="w-1/2 px-2 py-1 rounded glass-input text-xs font-bold text-emerald-400"
              />
              <input
                type="text"
                value={s.label || ''}
                onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                placeholder="Label"
                className="w-1/2 px-2 py-1 rounded glass-input text-xs"
              />
              <button
                type="button"
                onClick={() => handleRemoveStat(idx)}
                className="p-1 text-slate-500 hover:text-rose-400"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroBlockEditor;
