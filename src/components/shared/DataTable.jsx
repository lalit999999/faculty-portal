import React from "react";
import { formatDate } from "../../utils/dateFormats";

const DataTable = ({ headers, rows, keys }) => {
  if (!rows || rows.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
              {keys.map((key, i) => {
                let value = row[key];
                // Auto-format if the key suggests a date
                if (key.includes("date")) value = formatDate(value);
                return (
                  <td key={i} className="px-4 py-3 text-slate-700">
                    {value || <span className="text-slate-300">—</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
