import React from "react";

const ResearchTags = ({ tags }) => {
  if (!tags) return null;
  const tagList = tags.split(",").map((tag) => tag.trim());

  return (
    <div className="mt-6">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">
        Research Expertise
      </p>
      <div className="flex flex-wrap gap-2">
        {tagList.map((tag, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-md text-xs font-medium shadow-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ResearchTags;
