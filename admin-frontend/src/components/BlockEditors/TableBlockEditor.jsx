import React from 'react';
import { Plus, Trash2, Table as TableIcon } from 'lucide-react';

const TableBlockEditor = ({ data, onChange }) => {
  const headers = Array.isArray(data.headers) ? data.headers : ['Column 1', 'Column 2'];
  const rows = Array.isArray(data.rows) ? data.rows : [['Data 1', 'Data 2']];
  const caption = data.caption || '';

  const handleHeaderChange = (index, value) => {
    const newHeaders = [...headers];
    newHeaders[index] = value;
    onChange({ ...data, headers: newHeaders });
  };

  const handleAddColumn = () => {
    const newHeaders = [...headers, `Column ${headers.length + 1}`];
    const newRows = rows.map((r) => [...r, '']);
    onChange({ ...data, headers: newHeaders, rows: newRows });
  };

  const handleRemoveColumn = (colIdx) => {
    if (headers.length <= 1) return;
    const newHeaders = headers.filter((_, i) => i !== colIdx);
    const newRows = rows.map((r) => r.filter((_, i) => i !== colIdx));
    onChange({ ...data, headers: newHeaders, rows: newRows });
  };

  const handleCellChange = (rowIdx, colIdx, value) => {
    const newRows = [...rows];
    const row = [...newRows[rowIdx]];
    row[colIdx] = value;
    newRows[rowIdx] = row;
    onChange({ ...data, rows: newRows });
  };

  const handleAddRow = () => {
    const newRow = new Array(headers.length).fill('');
    onChange({ ...data, rows: [...rows, newRow] });
  };

  const handleRemoveRow = (rowIdx) => {
    if (rows.length <= 1) return;
    const newRows = rows.filter((_, i) => i !== rowIdx);
    onChange({ ...data, rows: newRows });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-1">Table Caption / Title</label>
        <input
          type="text"
          value={caption}
          onChange={(e) => onChange({ ...data, caption: e.target.value })}
          placeholder="e.g. Asset Performance Benchmark Table"
          className="w-full px-3 py-1.5 rounded-lg glass-input text-xs"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/60 p-2">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-slate-800">
              {headers.map((h, cIdx) => (
                <th key={cIdx} className="p-2 min-w-[120px]">
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={h}
                      onChange={(e) => handleHeaderChange(cIdx, e.target.value)}
                      className="w-full px-2 py-1 rounded glass-input font-bold text-emerald-400"
                    />
                    {headers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveColumn(cIdx)}
                        className="p-1 hover:text-rose-400 text-slate-500"
                        title="Delete Column"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </th>
              ))}
              <th className="p-2 w-10">
                <button
                  type="button"
                  onClick={handleAddColumn}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400"
                  title="Add Column"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="border-b border-slate-800/50">
                {headers.map((_, cIdx) => (
                  <td key={cIdx} className="p-2">
                    <input
                      type="text"
                      value={row[cIdx] || ''}
                      onChange={(e) => handleCellChange(rIdx, cIdx, e.target.value)}
                      className="w-full px-2 py-1 rounded glass-input"
                    />
                  </td>
                ))}
                <td className="p-2 text-center">
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(rIdx)}
                      className="p-1 hover:text-rose-400 text-slate-500"
                      title="Delete Row"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={handleAddRow}
        className="py-1.5 px-3 rounded-lg bg-slate-800 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 border border-slate-700"
      >
        <Plus className="w-3.5 h-3.5 text-emerald-400" />
        <span>Add Data Row</span>
      </button>
    </div>
  );
};

export default TableBlockEditor;
