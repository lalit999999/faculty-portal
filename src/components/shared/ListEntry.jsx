import React from "react";

const ListEntry = ({ items, sectionId }) => (
  <ul className="space-y-6">
    {items.map((item, idx) => (
      <li
        key={idx}
        className="relative pl-6 border-l-2 border-slate-100 hover:border-blue-400 transition-colors"
      >
        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-slate-200" />
        {sectionId === "journal_papers" ? (
          <div>
            <h4 className="font-bold text-slate-800 leading-snug">
              {item.title}
            </h4>
            <p className="text-sm text-slate-500 mt-1">{item.authors}</p>
            <p className="text-xs font-bold text-blue-600 mt-2 uppercase tracking-tight">
              {item.journal_name} | {item.publication_year} | {item.indexing}
            </p>
          </div>
        ) : sectionId === "education" ? (
          <div>
            <h4 className="font-bold text-slate-800">
              {item.certification} in {item.specialization}
            </h4>
            <p className="text-sm text-slate-600">
              {item.institution} ({item.passing_year})
            </p>
          </div>
        ) : (
          <p className="text-slate-700 text-sm">{JSON.stringify(item)}</p>
        )}
      </li>
    ))}
  </ul>
);

export default ListEntry;
