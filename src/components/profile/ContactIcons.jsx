import React from "react";

const ContactIcons = ({ profile }) => {
  const links = [
    { label: "LinkedIn", url: profile.linkedin },
    { label: "Google Scholar", url: profile.google_scholar },
    { label: "ORCID", url: profile.orcid },
    { label: "Vidwan", url: profile.vidwan },
    { label: "CV", url: profile.cv },
  ].filter((link) => link.url && link.url !== "");

  return (
    <div className="flex flex-wrap gap-3 mt-4">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 rounded text-xs font-bold transition-colors border border-slate-200"
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  );
};

export default ContactIcons;
