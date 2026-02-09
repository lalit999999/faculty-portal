import React from "react";

const ProfileHeader = ({ profile, data }) => {
  // 🛡️ CRITICAL FIX: If data hasn't loaded yet, don't try to read properties
  if (!profile || !data) return null;

  // Now it's safe to calculate stats
  const stats = [
    { label: "Journal Papers", count: data.journal_papers?.length },
    { label: "Sponsored Projects", count: data.sponsored_projects?.length },
    { label: "PhD Candidates", count: data.phd_candidates?.length },
    { label: "Intellectual Property Rights", count: data.ipr?.length },
    { label: "Conference Papers", count: data.conference_papers?.length },
  ].filter((s) => s.count > 0);

  const socialLinks = [
    {
      id: "vidwan",
      url: profile.vidwan,
      img: "https://vidwan.inflibnet.ac.in/images/logo.png",
    },
    {
      id: "scholar",
      url: profile.google_scholar,
      img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Scholar_logo.svg",
    },
    {
      id: "orcid",
      url: profile.orcid,
      img: "https://orcid.org/assets/vectors/orcid.logo.icon.svg",
    },
  ].filter((link) => link.url && link.url !== "");

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 flex flex-col md:flex-row gap-8 mb-8 border border-slate-100 dark:border-slate-700">
      {/* Left side: Photo & Social */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <img
            src={profile.image}
            alt={profile.name}
            className="w-44 h-52 object-cover rounded-lg border-4 border-white dark:border-slate-700 shadow-md"
            onError={(e) => {
              e.target.src =
                "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(profile.name);
            }}
          />
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              className="absolute -right-2 top-1/2 -translate-y-1/2 bg-[#0077b5] p-2 rounded-md shadow-lg"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                className="w-4 h-4 invert"
                alt="LinkedIn"
              />
            </a>
          )}
        </div>
        <div className="flex gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 p-2 border border-slate-200 dark:border-slate-600 rounded-md bg-white flex items-center justify-center grayscale hover:grayscale-0 transition-all"
            >
              <img
                src={link.img}
                alt={link.id}
                className="max-w-full max-h-full"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Right side: Info & Red Boxes */}
      <div className="flex-1">
        <div className="mb-6 border-b border-slate-100 dark:border-slate-700 pb-4">
          <h1 className="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            {profile.name}
          </h1>
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
            {profile.designation}
          </p>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {profile.department}
          </p>
          <div className="mt-3 space-y-1">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              📧 <span className="underline">{profile.email}</span>
            </p>
            {profile.ext_no && (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                📞 Ext: {profile.ext_no}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#a52a2a] text-white p-3 rounded-lg text-center flex flex-col justify-center min-w-[110px] shadow-sm"
            >
              <span className="text-3xl font-black leading-none">
                {stat.count}
              </span>
              <span className="text-[10px] uppercase font-bold mt-2 leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
