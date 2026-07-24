import React from 'react';

const ParagraphBlockEditor = ({ data, onChange }) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-400">Paragraph Content</label>
      <textarea
        rows={4}
        value={data.text || ''}
        onChange={(e) => onChange({ ...data, text: e.target.value })}
        placeholder="Enter body text... (Inline LaTeX syntax supported, e.g. $E=mc^2$)"
        className="w-full px-3 py-2 rounded-lg glass-input text-sm resize-y"
      />
      <p className="text-[11px] text-slate-500">
        💡 Tip: Wrap math symbols inside single dollar signs like <code className="text-emerald-400 font-mono">{'$EF_{grid}$'}</code> for inline formula rendering.
      </p>
    </div>
  );
};

export default ParagraphBlockEditor;
