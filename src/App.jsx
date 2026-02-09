import React, { useState, useEffect } from "react";
import { useFaculty } from "./hooks/useFaculty";
import Navbar from "./components/layout/Navbar";
import Section from "./components/layout/Section";
import ProfileHeader from "./components/profile/ProfileHeader";
import {
  BookOpenIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  LightBulbIcon,
  CurrencyDollarIcon,
  TrophyIcon,
  UserGroupIcon,
  MicrophoneIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";

// SectionContent helper to handle dynamic API keys
const SectionContent = ({ id, data }) => {
  if (id === "about_me") {
    return (
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
        {data[0]?.content}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-700">
      {data.map((item, idx) => {
        const mainTitle =
          item.topic ||
          item.title ||
          item.project_title ||
          item.certification ||
          item.work_experiences ||
          item.event_name ||
          item.honour_award;
        const subTitle =
          item.institute_name ||
          item.journal_name ||
          item.funding_agency ||
          item.institution ||
          item.event_name ||
          item.membership_society;
        const date =
          item.lecture_date ||
          item.publication_date ||
          item.start_date ||
          item.year ||
          item.passing_year;

        return (
          <li key={idx} className="py-3 first:pt-0 last:pb-0">
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">
                  {mainTitle}
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
                  {subTitle}
                </p>
              </div>
              {date && (
                <span className="shrink-0 text-[10px] font-bold text-slate-400 uppercase">
                  {new Date(date).getFullYear() || date}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

const App = () => {
  const [email, setEmail] = useState("");
  const [isDark, setIsDark] = useState(false);
  const { data, loading, error, getProfile } = useFaculty();

  const sectionConfig = [
    {
      id: "about_me",
      title: "About",
      icon: <BookOpenIcon className="h-4 w-4" />,
    },
    {
      id: "work_experience",
      title: "Work Experience",
      icon: <BriefcaseIcon className="h-4 w-4" />,
    },
    {
      id: "education",
      title: "Education",
      icon: <AcademicCapIcon className="h-4 w-4" />,
    },
    {
      id: "journal_papers",
      title: "Journal Papers",
      icon: <DocumentTextIcon className="h-4 w-4" />,
    },
    {
      id: "talks_and_lectures",
      title: "Talks & Lectures",
      icon: <MicrophoneIcon className="h-4 w-4" />,
    },
    {
      id: "phd_candidates",
      title: "PhD Candidates",
      icon: <AcademicCapIcon className="h-4 w-4" />,
    },
  ];
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const handleSearch = (e) => {
    e.preventDefault();
    if (email) getProfile(email);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] transition-colors duration-300 dark:bg-slate-900">
      <Navbar isDark={isDark} toggleDark={() => setIsDark(!isDark)} />

      <main className="mx-auto max-w-6xl px-4 py-12">
        {/* VIEW 1: WELCOME PAGE (Shows if no data is loaded) */}
        {!data && !loading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl max-w-md w-full border border-slate-100 dark:border-slate-700">
              <div className="bg-[#a52a2a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <AcademicCapIcon className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-black text-slate-800 dark:text-white uppercase mb-2">
                Faculty Portal
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Enter faculty email to view research profile and academic
                activities.
              </p>

              <form onSubmit={handleSearch} className="space-y-4">
                <input
                  type="email"
                  placeholder="e.g. balaji.cs@nitp.ac.in"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#a52a2a] outline-none dark:bg-slate-900 dark:border-slate-600 dark:text-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-[#a52a2a] hover:bg-[#8b2424] text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                  Search Profile
                </button>
              </form>
            </div>
          </div>
        )}

        {/* LOADING STATE */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#a52a2a]"></div>
            <p className="mt-4 text-slate-500 font-bold uppercase tracking-widest text-xs">
              Loading Profile...
            </p>
          </div>
        )}

        {/* ERROR STATE */}
        {error && (
          <div className="max-w-md mx-auto bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg text-center">
            {error}. Please check the email and try again.
          </div>
        )}

        {/* VIEW 2: FACULTY INFORMATION (Shows only when data is fetched) */}
        {data && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button
              onClick={() => window.location.reload()}
              className="text-xs font-bold text-slate-400 hover:text-[#a52a2a] uppercase tracking-widest mb-4"
            >
              ← Back to Search
            </button>

            <ProfileHeader profile={data.profile} data={data} />

            <div className="space-y-2">
              {sectionConfig.map((sec) => {
                const sectionData = data[sec.id];
                if (
                  !sectionData ||
                  (Array.isArray(sectionData) && sectionData.length === 0)
                )
                  return null;

                return (
                  <Section
                    key={sec.id}
                    title={sec.title}
                    icon={sec.icon}
                    count={Array.isArray(sectionData) ? sectionData.length : 0}
                  >
                    <SectionContent id={sec.id} data={sectionData} />
                  </Section>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
