import React, { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

const Section = ({ title, icon, count, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between p-3 text-left transition-colors ${
          isOpen
            ? "bg-[#a52a2a] text-white"
            : "bg-[#a52a2a] text-white/90 hover:bg-[#8b2424]"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-white/20">
            {icon}
          </div>
          <div>
            <h3 className="font-bold uppercase tracking-wide text-sm">
              {title}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {count > 0 && (
            <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded">
              {count}
            </span>
          )}
          {isOpen ? (
            <ChevronUpIcon className="h-4 w-4" />
          ) : (
            <ChevronDownIcon className="h-4 w-4" />
          )}
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[5000px] p-4 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="text-slate-700 dark:text-slate-300">{children}</div>
      </div>
    </div>
  );
};

export default Section;
