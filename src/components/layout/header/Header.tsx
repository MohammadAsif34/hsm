"use client";

import { useState } from "react";
import { Megaphone, User, Settings, LogOut, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const currentUser = {
  name: "Debashis Roy",
  role: "Chief Warden",
  initials: "DR",
};

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="h-16 py-2 bg-black text-white border-b border-black flex items-center justify-between px-4 lg:px-10 relative">
      {/* Logo */}
      <Link
        href="/"
        className="px-2 py-1 bg-white border border-white flex items-center shrink-0"
      >
        <Image
          src="/icons/logo2.png"
          alt="HMS Logo"
          width={100}
          height={40}
          className="h-8 w-auto object-contain"
          priority
        />
      </Link>

      {/* Center Title */}
      <h1 className="hidden md:block text-lg lg:text-xl font-bold tracking-wider uppercase text-center">
        Hostel Management System
      </h1>

      {/* Right Actions: Notifications + User Profile */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Notifications Button */}
        <button
          type="button"
          className="px-3 py-1.5 bg-white text-black border border-white text-xs font-mono font-semibold uppercase tracking-wide flex items-center gap-2 hover:bg-neutral-200 transition cursor-pointer"
        >
          <Megaphone size={15} />
          <span className="hidden sm:inline">Notifications</span>
          <span className="px-1.5 bg-black text-white text-[11px]">3</span>
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="px-2.5 py-1 border border-neutral-600 hover:border-white bg-neutral-950 text-white flex items-center gap-2.5 transition cursor-pointer"
          >
            {/* Initials Stamp */}
            <span className="w-7 h-7 bg-white text-black font-mono font-bold text-xs flex items-center justify-center">
              {currentUser.initials}
            </span>

            {/* Name & Role */}
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-bold tracking-wide">
                {currentUser.name}
              </p>
              <p className="text-[10px] font-mono text-neutral-400 uppercase">
                {currentUser.role}
              </p>
            </div>

            <ChevronDown
              size={14}
              className={`text-neutral-400 transition-transform ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Sheet */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white text-black border border-black shadow-lg z-50">
              <div className="px-3.5 py-2.5 border-b border-black bg-neutral-50">
                <p className="text-xs font-bold">{currentUser.name}</p>
                <p className="text-[11px] font-mono text-neutral-600 uppercase">
                  {currentUser.role}
                </p>
              </div>

              <div className="py-1 text-xs font-mono">
                <Link
                  href="/dashboard/profile"
                  onClick={() => setMenuOpen(false)}
                  className="px-3.5 py-2 flex items-center gap-2.5 hover:bg-black hover:text-white transition"
                >
                  <User size={14} />
                  <span>My Profile</span>
                </Link>
                <Link
                  href="/dashboard/settings"
                  onClick={() => setMenuOpen(false)}
                  className="px-3.5 py-2 flex items-center gap-2.5 hover:bg-black hover:text-white transition"
                >
                  <Settings size={14} />
                  <span>Settings</span>
                </Link>
              </div>

              <div className="border-t border-black">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    alert("Signing out...");
                  }}
                  className="w-full px-3.5 py-2 text-xs font-mono font-semibold uppercase flex items-center gap-2.5 hover:bg-black hover:text-white transition cursor-pointer text-left"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
