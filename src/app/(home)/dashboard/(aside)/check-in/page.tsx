"use client";

import { useState } from "react";

interface MovementLog {
  logId: string;
  personName: string;
  idNumber: string;
  category: "Resident" | "Guest";
  hostel: string;
  roomNo: string;
  action: "CHECK-IN" | "CHECK-OUT";
  timestamp: string;
  remarks: string;
}

const initialLogs: MovementLog[] = [
  {
    logId: "MOV-2026-412",
    personName: "Aarav Sharma",
    idNumber: "CSE-24-112",
    category: "Resident",
    hostel: "Boys Hostel — Newton Campus",
    roomNo: "406",
    action: "CHECK-IN",
    timestamp: "06 Dec 2026, 09:15 AM",
    remarks: "Semester Joining",
  },
  {
    logId: "MOV-2026-411",
    personName: "Subrata Banerjee",
    idNumber: "AAD-8841-9021",
    category: "Guest",
    hostel: "Boys Hostel — Newton Campus",
    roomNo: "117 (Guest)",
    action: "CHECK-IN",
    timestamp: "05 Dec 2026, 06:40 PM",
    remarks: "Parent Visit (2 Nights)",
  },
  {
    logId: "MOV-2026-410",
    personName: "Ananya Sen",
    idNumber: "ECE-25-041",
    category: "Resident",
    hostel: "Girls Hostel — Park Circus Campus",
    roomNo: "203",
    action: "CHECK-OUT",
    timestamp: "05 Dec 2026, 02:10 PM",
    remarks: "Winter Vacation Leave",
  },
  {
    logId: "MOV-2026-409",
    personName: "Meera Mukherjee",
    idNumber: "PAN-BMK8192P",
    category: "Guest",
    hostel: "Girls Hostel — Newton Campus",
    roomNo: "318 (Guest)",
    action: "CHECK-OUT",
    timestamp: "04 Dec 2026, 11:00 AM",
    remarks: "Settled ₹1,600 (2 Days)",
  },
];

const CheckInOutPage = () => {
  const [logs, setLogs] = useState<MovementLog[]>(initialLogs);
  const [filterType, setFilterType] = useState<
    "ALL" | "CHECK-IN" | "CHECK-OUT"
  >("ALL");
  const [banner, setBanner] = useState<string | null>(null);

  const [form, setForm] = useState({
    action: "CHECK-IN" as "CHECK-IN" | "CHECK-OUT",
    category: "Resident" as "Resident" | "Guest",
    personName: "",
    idNumber: "",
    hostel: "Boys Hostel — Newton Campus",
    roomNo: "105",
    remarks: "",
  });

  const handleRecordMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.personName.trim() || !form.idNumber.trim()) return;

    const newEntry: MovementLog = {
      logId: `MOV-2026-${413 + logs.length}`,
      personName: form.personName,
      idNumber: form.idNumber.toUpperCase(),
      category: form.category,
      hostel: form.hostel,
      roomNo:
        form.category === "Guest" && !form.roomNo.includes("Guest")
          ? `${form.roomNo} (Guest)`
          : form.roomNo,
      action: form.action,
      timestamp: "06 Dec 2026, 01:27 AM",
      remarks:
        form.remarks ||
        (form.action === "CHECK-IN" ? "Room Entry" : "Room Vacated"),
    };

    setLogs([newEntry, ...logs]);
    setBanner(
      `${newEntry.action} RECORDED: ${newEntry.personName} — ROOM ${newEntry.roomNo} [${newEntry.logId}]`,
    );
    setForm({ ...form, personName: "", idNumber: "", remarks: "" });
  };

  const handleQuickCheckout = (entry: MovementLog) => {
    const checkoutEntry: MovementLog = {
      logId: `MOV-2026-${413 + logs.length}`,
      personName: entry.personName,
      idNumber: entry.idNumber,
      category: entry.category,
      hostel: entry.hostel,
      roomNo: entry.roomNo,
      action: "CHECK-OUT",
      timestamp: "06 Dec 2026, 01:27 AM",
      remarks: `Checked out from ${entry.logId}`,
    };
    setLogs([checkoutEntry, ...logs]);
    setBanner(`CHECK-OUT LOGGED FOR ${entry.personName} (${entry.roomNo})`);
  };

  const filteredLogs = logs.filter(
    (item) => filterType === "ALL" || item.action === filterType,
  );

  return (
    <div className="text-black">
      {/* Top Document Header */}
      <div className="px-6 py-3.5 border-b border-black flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold text-base tracking-widest uppercase">
          05. Check-In &amp; Check-Out Register
        </h2>
        <span className="text-xs font-mono border border-black px-2 py-0.5">
          DATE: 06 DEC 2026
        </span>
      </div>

      {/* Confirmation Banner */}
      {banner && (
        <div className="px-6 py-2.5 bg-black text-white text-xs font-mono uppercase tracking-wider flex items-center justify-between">
          <span>■ {banner}</span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="p-6 space-y-8">
        {/* CHECK-IN / OUT ENTRY FORM */}
        <form
          onSubmit={handleRecordMovement}
          className="border border-black bg-white"
        >
          <div className="px-4 py-2.5 border-b border-black bg-neutral-100 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              Log New Movement Entry
            </h3>

            {/* Action Switcher */}
            <div className="flex border border-black text-xs font-mono">
              {(["CHECK-IN", "CHECK-OUT"] as const).map((act) => (
                <button
                  key={act}
                  type="button"
                  onClick={() => setForm({ ...form, action: act })}
                  className={`px-3 py-1 font-bold uppercase cursor-pointer transition ${
                    form.action === act
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-neutral-100"
                  }`}
                >
                  {act}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Occupant Type */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Occupant Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as "Resident" | "Guest",
                    roomNo: e.target.value === "Guest" ? "117" : "105",
                  })
                }
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              >
                <option value="Resident">Resident Student</option>
                <option value="Guest">Guest Room Visitor (4-Bed)</option>
              </select>
            </div>

            {/* Person Name */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Siddharth Das"
                value={form.personName}
                onChange={(e) =>
                  setForm({ ...form, personName: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              />
            </div>

            {/* Roll / Govt ID */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                {form.category === "Resident"
                  ? "Student Roll No. *"
                  : "Govt ID / Aadhaar No. *"}
              </label>
              <input
                type="text"
                required
                placeholder={
                  form.category === "Resident"
                    ? "e.g., IT-25-088"
                    : "e.g., AAD-4412-9011"
                }
                value={form.idNumber}
                onChange={(e) => setForm({ ...form, idNumber: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white uppercase focus:outline-none"
              />
            </div>

            {/* Hostel Building */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Hostel Building
              </label>
              <select
                value={form.hostel}
                onChange={(e) => setForm({ ...form, hostel: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              >
                <option value="Boys Hostel — Newton Campus">
                  Boys Hostel — Newton Campus
                </option>
                <option value="Girls Hostel — Newton Campus">
                  Girls Hostel — Newton Campus
                </option>
                <option value="Girls Hostel — Park Circus Campus">
                  Girls Hostel — Park Circus Campus
                </option>
              </select>
            </div>

            {/* Room No */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Room Number
              </label>
              <input
                type="text"
                required
                placeholder="e.g., 406 or 117"
                value={form.roomNo}
                onChange={(e) => setForm({ ...form, roomNo: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white font-mono focus:outline-none"
              />
            </div>

            {/* Remarks */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Purpose / Remarks
              </label>
              <input
                type="text"
                placeholder="e.g., Vacation Leave / Parent Stay"
                value={form.remarks}
                onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Submit Bar */}
          <div className="px-5 py-3 border-t border-black bg-neutral-50 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-neutral-700">
              MODE: <strong>{form.action}</strong> (
              {form.category.toUpperCase()})
            </span>
            <button
              type="submit"
              className="px-5 py-2 bg-black text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-neutral-800 transition cursor-pointer"
            >
              Record {form.action} →
            </button>
          </div>
        </form>

        {/* MOVEMENT REGISTER TABLE */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black pb-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              Daily Movement Log ({filteredLogs.length})
            </h3>

            {/* Filter Tabs */}
            <div className="flex gap-1 text-[11px] font-mono">
              {(["ALL", "CHECK-IN", "CHECK-OUT"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterType(tab)}
                  className={`px-2.5 py-1 border border-black cursor-pointer transition ${
                    filterType === tab
                      ? "bg-black text-white font-bold"
                      : "bg-white text-black hover:bg-neutral-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-black overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-black text-white text-[11px] font-mono uppercase tracking-wider">
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Log ID
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Name &amp; ID
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Type
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Hostel &amp; Room
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Timestamp &amp; Remarks
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Status
                  </th>
                  <th className="py-2.5 px-3 text-center">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black">
                {filteredLogs.map((item) => (
                  <tr
                    key={item.logId}
                    className="hover:bg-neutral-50 transition"
                  >
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {item.logId}
                    </td>
                    <td className="py-2.5 px-3 border-r border-black">
                      <p className="font-bold">{item.personName}</p>
                      <p className="text-[11px] font-mono text-neutral-600">
                        {item.idNumber}
                      </p>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {item.category}
                    </td>
                    <td className="py-2.5 px-3 border-r border-black">
                      <p className="text-xs">{item.hostel}</p>
                      <p className="text-xs font-mono font-bold">
                        Room {item.roomNo}
                      </p>
                    </td>
                    <td className="py-2.5 px-3 border-r border-black">
                      <p className="text-xs font-mono">{item.timestamp}</p>
                      <p className="text-xs text-neutral-600">{item.remarks}</p>
                    </td>
                    <td className="py-2.5 px-3 border-r border-black font-mono text-xs">
                      <span
                        className={`px-2 py-0.5 border border-black font-bold ${
                          item.action === "CHECK-IN"
                            ? "bg-black text-white"
                            : "bg-white text-black"
                        }`}
                      >
                        {item.action}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {item.action === "CHECK-IN" ? (
                        <button
                          type="button"
                          onClick={() => handleQuickCheckout(item)}
                          className="px-2.5 py-1 text-[11px] font-mono uppercase border border-black bg-white hover:bg-black hover:text-white transition cursor-pointer"
                        >
                          Check Out →
                        </button>
                      ) : (
                        <span className="text-[11px] font-mono text-neutral-400">
                          CLOSED
                        </span>
                      )}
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

export default CheckInOutPage;
