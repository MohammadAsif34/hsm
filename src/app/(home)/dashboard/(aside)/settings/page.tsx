"use client";

import { useState } from "react";

const SettingsPage = () => {
  const [savedBanner, setSavedBanner] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Debashis Roy",
    employeeId: "WRD-2026-014",
    role: "Chief Warden",
    email: "debashis.roy@hms-campus.edu.in",
    phone: "+91 98300 45120",
    campus: "Newton Campus",
  });

  const [hostelPrefs, setHostelPrefs] = useState({
    gateCurfew: "22:00",
    guestDailyRate: "800",
    autoFeeReminder: true,
    smsGateAlerts: true,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <div className="text-black">
      {/* Top Document Header */}
      <div className="px-6 py-3.5 border-b border-black flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-base tracking-widest uppercase">
            Settings &amp; Warden Profile
          </h2>
        </div>
        <span className="text-xs font-mono border border-black px-2 py-0.5">
          RECORD: {profile.employeeId}
        </span>
      </div>

      {/* Save Confirmation Banner */}
      {savedBanner && (
        <div className="px-6 py-2.5 bg-black text-white text-xs font-mono uppercase tracking-wider flex items-center justify-between">
          <span>■ Changes recorded successfully to system ledger.</span>
          <button
            type="button"
            onClick={() => setSavedBanner(false)}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handleSave} className="p-6 max-w-4xl space-y-8">
        {/* SECTION 01: WARDEN PROFILE */}
        <section className="border border-black bg-white">
          <div className="px-4 py-2.5 border-b border-black bg-neutral-100 flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              01. Warden Profile Details
            </h3>
            <span className="text-[11px] font-mono text-neutral-600">
              OFFICIAL IDENTITY
            </span>
          </div>

          <div className="p-5 space-y-5">
            {/* Identity Header Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-300">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-black text-white font-mono font-bold text-lg flex items-center justify-center shrink-0">
                  {profile.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-lg leading-tight">
                    {profile.fullName || "Unnamed Warden"}
                  </p>
                  <p className="text-xs font-mono text-neutral-600 uppercase mt-0.5">
                    {profile.role} • {profile.campus}
                  </p>
                </div>
              </div>

              <div className="text-xs font-mono border border-black px-3 py-1.5 bg-neutral-50 w-fit">
                STATUS: ● VERIFIED STAFF
              </div>
            </div>

            {/* Profile Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) =>
                    setProfile({ ...profile, fullName: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none focus:bg-neutral-50"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Designation / Role
                </label>
                <input
                  type="text"
                  value={profile.role}
                  disabled
                  className="w-full px-3 py-2 text-sm border border-neutral-400 bg-neutral-100 text-neutral-600 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none focus:bg-neutral-50"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Contact Number
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none focus:bg-neutral-50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Assigned Campus
                </label>
                <select
                  value={profile.campus}
                  onChange={(e) =>
                    setProfile({ ...profile, campus: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                >
                  <option value="Newton Campus">Newton Campus</option>
                  <option value="Park Circus Campus">Park Circus Campus</option>
                  <option value="All Campuses">All Campuses</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: HOSTEL RULES & PREFERENCES */}
        <section className="border border-black bg-white">
          <div className="px-4 py-2.5 border-b border-black bg-neutral-100 flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              02. Hostel Operations &amp; Rules
            </h3>
            <span className="text-[11px] font-mono text-neutral-600">
              SYSTEM CONFIG
            </span>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Night Gate Curfew Time
                </label>
                <input
                  type="time"
                  value={hostelPrefs.gateCurfew}
                  onChange={(e) =>
                    setHostelPrefs({
                      ...hostelPrefs,
                      gateCurfew: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Guest Room Tariff (₹ / Day)
                </label>
                <input
                  type="number"
                  value={hostelPrefs.guestDailyRate}
                  onChange={(e) =>
                    setHostelPrefs({
                      ...hostelPrefs,
                      guestDailyRate: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2.5 border-t border-neutral-200">
              <label className="flex items-center justify-between p-2.5 border border-neutral-300 hover:border-black cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold">
                    Monthly Fee Ledger Reminders
                  </span>
                  <span className="block text-xs text-neutral-600">
                    Notify residents automatically 5 days before due date
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={hostelPrefs.autoFeeReminder}
                  onChange={(e) =>
                    setHostelPrefs({
                      ...hostelPrefs,
                      autoFeeReminder: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-black"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 border border-neutral-300 hover:border-black cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold">
                    Late Gate-Pass Alerts
                  </span>
                  <span className="block text-xs text-neutral-600">
                    Flag entries recorded after curfew time in attendance log
                  </span>
                </div>
              </label>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
};
export default SettingsPage;
