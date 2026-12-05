"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { code: "01", label: "Dashboard", href: "/dashboard" },
  { code: "02", label: "Room Allotment", href: "/dashboard/allot" },
  { code: "03", label: "Rooms & Floors", href: "/dashboard/rooms" },
  { code: "04", label: "Residents / Students", href: "/dashboard/residents" },
  { code: "05", label: "Check-In & Out", href: "/dashboard/check-in" },
  { code: "06", label: "Guest Rooms", href: "/dashboard/guests" },
  { code: "07", label: "Fees & Rent Ledger", href: "/dashboard/fees" },
  { code: "08", label: "Mess & Dining", href: "/dashboard/mess" },
  {
    code: "09",
    label: "Attendance & Gate Pass",
    href: "/dashboard/attendance",
  },
  {
    code: "10",
    label: "Complaints & Maintenance",
    href: "/dashboard/complaints",
  },
  { code: "11", label: "Staff & Notices", href: "/dashboard/notices" },
  { code: "12", label: "Settings", href: "/dashboard/settings" },
];

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  return (
    <section className="w-full h-screen flex bg-neutral-50 text-black p-3 gap-3 overflow-hidden selection:bg-black selection:text-white">
      <aside className="w-72 shrink-0 h-full">
        <div className="w-full h-full bg-white border border-black flex flex-col justify-between">
          <div className="flex flex-col min-h-0">
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-black flex items-center justify-between shrink-0">
              <h2 className="font-bold text-base tracking-widest uppercase">
                Warden Panel
              </h2>
              <span className="text-[11px] font-mono border border-black px-1.5 py-0.5">
                HMS
              </span>
            </div>

            {/* Navigation List */}
            <nav className="p-2.5 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 text-sm border flex items-center justify-between transition ${
                      isActive
                        ? "bg-black text-white border-black font-semibold"
                        : "bg-white text-black border-transparent hover:border-black"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`text-[11px] font-mono ${
                          isActive ? "text-neutral-300" : "text-neutral-500"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs font-mono">
                      {isActive ? "■" : "→"}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-black text-[11px] font-mono uppercase tracking-wider flex justify-between text-neutral-700 shrink-0">
            <span>Ledger</span>
            <span>● Active</span>
          </div>
        </div>
      </aside>

      <article className="flex-1 h-full min-w-0">
        <div className="w-full h-full bg-white border border-black overflow-y-auto">
          {children}
        </div>
      </article>
    </section>
  );
};

export default DashboardLayout;
