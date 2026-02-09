import React from "react";
import {
  AcademicCapIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";

const Navbar = ({ isDark, toggleDark, onSectionClick }) => {
  return (
    <nav className=" top-0 z-50 bg-[#001529] text-white shadow-md px-6 py-3">
      <div className="flex items-center justify-center max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <img
            src="https://res.cloudinary.com/dsmyka9cr/image/upload/v1770575382/nitplogo_je6ekp.png"
            alt="NITP"
            className=" w-15"
          />
          <div>
            <h1 className="text-sm font-bold leading-none">NIT Patna</h1>
            <p className="text-[10px] uppercase tracking-widest text-blue-400">
              Faculty Portal
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
