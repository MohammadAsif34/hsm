"use client";

import { useState } from "react";

interface Notice {
  id: string;
  title: string;
  category: "Urgent" | "General" | "Mess" | "Maintenance";
  campus: string;
  date: string;
  body: string;
}

interface StaffMember {
  id: string;
  name: string;
  role: string;
  shift: string;
  campus: string;
  phone: string;
  onDuty: boolean;
}

const initialNotices: Notice[] = [
  {
    id: "NTC-104",
    title: "Night Gate Curfew Strict Compliance",
    category: "Urgent",
    campus: "All Campuses",
    date: "05 Dec 2026",
    body: "All residents must report back to their respective hostels by 10:00 PM sharp. Late entries require prior digital gate pass approval.",
  },
  {
    id: "NTC-103",
    title: "Overhead Water Tank Cleaning — Floors 6 to 10",
    category: "Maintenance",
    campus: "Newton Campus",
    date: "03 Dec 2026",
    body: "Water supply on upper floors will remain suspended between 11:00 AM and 2:00 PM tomorrow for routine sanitization.",
  },
  {
    id: "NTC-102",
    title: "Winter Dinner Timing Revision",
    category: "Mess",
    campus: "Park Circus Campus",
    date: "01 Dec 2026",
    body: "Dining hall dinner service will operate from 7:45 PM to 9:30 PM until February.",
  },
];

const initialStaff: StaffMember[] = [
  {
    id: "STF-01",
    name: "Debashis Roy",
    role: "Chief Warden",
    shift: "Day (09:00 – 18:00)",
    campus: "Newton Campus",
    phone: "+91 98300 45120",
    onDuty: true,
  },
  {
    id: "STF-02",
    name: "Sujata Chatterjee",
    role: "Girls Hostel Warden",
    shift: "Day (09:00 – 18:00)",
    campus: "Park Circus Campus",
    phone: "+91 98311 22419",
    onDuty: true,
  },
  {
    id: "STF-03",
    name: "Ramesh Mondal",
    role: "Night Security Supervisor",
    shift: "Night (20:00 – 06:00)",
    campus: "Newton Campus",
    phone: "+91 97482 11904",
    onDuty: true,
  },
  {
    id: "STF-04",
    name: "Tapan Das",
    role: "Mess & Kitchen In-Charge",
    shift: "Morning (06:00 – 15:00)",
    campus: "Newton Campus",
    phone: "+91 90514 88321",
    onDuty: false,
  },
  {
    id: "STF-05",
    name: "Kamal Hossain",
    role: "Electrical & Plumbing Caretaker",
    shift: "Day (10:00 – 19:00)",
    campus: "All Campuses",
    phone: "+91 98741 66210",
    onDuty: true,
  },
];

const StaffAndNoticesPage = () => {
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff);
  const [showNoticeForm, setShowNoticeForm] = useState(false);

  const [newNotice, setNewNotice] = useState({
    title: "",
    category: "General" as Notice["category"],
    campus: "All Campuses",
    body: "",
  });

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title.trim() || !newNotice.body.trim()) return;

    const created: Notice = {
      id: `NTC-${100 + notices.length + 1}`,
      title: newNotice.title,
      category: newNotice.category,
      campus: newNotice.campus,
      date: "06 Dec 2026",
      body: newNotice.body,
    };

    setNotices([created, ...notices]);
    setNewNotice({
      title: "",
      category: "General",
      campus: "All Campuses",
      body: "",
    });
    setShowNoticeForm(false);
  };

  const toggleDutyStatus = (id: string) => {
    setStaff((prev) =>
      prev.map((member) =>
        member.id === id ? { ...member, onDuty: !member.onDuty } : member,
      ),
    );
  };

  return (
    <div className="text-black">
      {/* Top Document Header */}
      <div className="px-6 py-3.5 border-b border-black flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold text-base tracking-widest uppercase">
          11. Staff Register &amp; Official Notices
        </h2>
        <button
          type="button"
          onClick={() => setShowNoticeForm((prev) => !prev)}
          className="px-3.5 py-1.5 bg-black text-white border border-black text-xs font-mono uppercase tracking-wider hover:bg-white hover:text-black transition cursor-pointer"
        >
          {showNoticeForm ? "× Cancel Circular" : "+ Issue New Notice"}
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Publish Notice Form (Collapsible) */}
        {showNoticeForm && (
          <form
            onSubmit={handlePublishNotice}
            className="border border-black bg-neutral-50 p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-black pb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider">
                Draft Official Circular
              </span>
              <span className="text-[11px] font-mono text-neutral-600">
                DATE: 06 DEC 2026
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Category
                </label>
                <select
                  value={newNotice.category}
                  onChange={(e) =>
                    setNewNotice({
                      ...newNotice,
                      category: e.target.value as Notice["category"],
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                >
                  <option value="General">General</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Mess">Mess</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Target Campus
                </label>
                <select
                  value={newNotice.campus}
                  onChange={(e) =>
                    setNewNotice({ ...newNotice, campus: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                >
                  <option value="All Campuses">All Campuses</option>
                  <option value="Newton Campus">Newton Campus</option>
                  <option value="Park Circus Campus">Park Circus Campus</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Notice Heading
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Holiday Gate Pass Submission Deadline"
                  value={newNotice.title}
                  onChange={(e) =>
                    setNewNotice({ ...newNotice, title: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                  Circular Details
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write official announcement details..."
                  value={newNotice.body}
                  onChange={(e) =>
                    setNewNotice({ ...newNotice, body: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 bg-black text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-neutral-800 transition cursor-pointer"
              >
                Publish Notice →
              </button>
            </div>
          </form>
        )}

        {/* SECTION A: OFFICIAL NOTICE BOARD */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-black pb-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              A. Active Notice Board ({notices.length})
            </h3>
            <span className="text-[11px] font-mono text-neutral-600">
              DISPLAYED TO ALL RESIDENTS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="border border-black bg-white p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono pb-2 border-b border-neutral-300">
                    <span
                      className={`px-1.5 py-0.5 border border-black font-bold uppercase ${
                        notice.category === "Urgent"
                          ? "bg-black text-white"
                          : "bg-white text-black"
                      }`}
                    >
                      {notice.category}
                    </span>
                    <span className="text-neutral-600">{notice.date}</span>
                  </div>

                  <h4 className="font-bold text-sm mt-3 leading-snug">
                    {notice.title}
                  </h4>
                  <p className="text-xs text-neutral-700 mt-2 leading-relaxed">
                    {notice.body}
                  </p>
                  {/* {notice.id} */}
                  <span className="px-1.5 pb-2 py-0.5 text-[11px] border bg-black font-bold text-white ">
                    {notice.campus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION B: HOSTEL STAFF DUTY REGISTER */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-black pb-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              B. Staff &amp; Duty Roster ({staff.length})
            </h3>
            <span className="text-[11px] font-mono text-neutral-600">
              CLICK STATUS TO TOGGLE SHIFT
            </span>
          </div>

          <div className="border border-black overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-black text-white text-[11px] font-mono uppercase tracking-wider">
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    ID
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Staff Name
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Role
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Campus
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Shift
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Contact
                  </th>
                  <th className="py-2.5 px-3 text-center">Duty Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black">
                {staff.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-neutral-50 transition"
                  >
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {member.id}
                    </td>
                    <td className="py-2.5 px-3 font-bold border-r border-black">
                      {member.name}
                    </td>
                    <td className="py-2.5 px-3 border-r border-black">
                      {member.role}
                    </td>
                    <td className="py-2.5 px-3 text-xs font-mono border-r border-black">
                      {member.campus}
                    </td>
                    <td className="py-2.5 px-3 text-xs font-mono border-r border-black">
                      {member.shift}
                    </td>
                    <td className="py-2.5 px-3 text-xs font-mono border-r border-black">
                      {member.phone}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => toggleDutyStatus(member.id)}
                        className={`px-2.5 py-1 text-[11px] font-mono uppercase font-semibold border border-black transition cursor-pointer ${
                          member.onDuty
                            ? "bg-black text-white"
                            : "bg-white text-black hover:bg-neutral-100"
                        }`}
                      >
                        {member.onDuty ? "● On Duty" : "○ Off Duty"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffAndNoticesPage;
