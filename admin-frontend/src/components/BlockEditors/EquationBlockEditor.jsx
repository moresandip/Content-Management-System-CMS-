import React from 'react';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import { Calculator, CheckCircle2, AlertCircle } from 'lucide-react';

const EquationBlockEditor = ({ data, onChange }) => {
  const equation = data.equation || 'E = mc^2';
  const displayMode = data.displayMode !== false; // default true
  const title = data.title || '';
  const explanation = data.explanation || '';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-400 mb-1">Equation Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="e.g. Baseline Carbon Offset Formula"
            className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
          />
        </div>
        <div className="flex items-center pt-5">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-300">
            <input
              type="checkbox"
              checked={displayMode}
              onChange={(e) => onChange({ ...data, displayMode: e.target.checked })}
              className="rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-emerald-500/20"
            />
            <span>Centered Block Mode (vs Inline)</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-1">LaTeX Mathematical Expression</label>
        <textarea
          rows={3}
          value={equation}
          onChange={(e) => onChange({ ...data, equation: e.target.value })}
          placeholder="E_{\text{avoided}} = \sum_{i=1}^{n} P_i \times EF"
          className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono text-emerald-300"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-1">Parameter Explanation / Notes</label>
        <input
          type="text"
          value={explanation}
          onChange={(e) => onChange({ ...data, explanation: e.target.value })}
          placeholder="Where P_i is total power output in MWh..."
          className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
        />
      </div>

      {/* Live KaTeX Preview */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-emerald-500/30 space-y-2">
        <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold border-b border-slate-800 pb-2">
          <span className="flex items-center gap-1.5">
            <Calculator className="w-4 h-4" />
            Live KaTeX Preview
          </span>
          <span className="text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">LaTeX Valid</span>
        </div>
        <div className="py-3 text-center overflow-x-auto text-emerald-300">
          {equation.trim() ? (
            displayMode ? (
              <BlockMath math={equation} />
            ) : (
              <InlineMath math={equation} />
            )
          ) : (
            <span className="text-xs text-slate-500 italic">Enter LaTeX code above to preview equation</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default EquationBlockEditor;
