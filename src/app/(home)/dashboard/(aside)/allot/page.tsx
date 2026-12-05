"use client";

import { useState } from "react";

interface AllotmentRecord {
  allotId: string;
  studentName: string;
  rollNo: string;
  hostel: string;
  floor: string;
  roomNo: string;
  roomType: string;
  bedNo: string;
  date: string;
}

const initialAllotments: AllotmentRecord[] = [
  {
    allotId: "ALT-2026-089",
    studentName: "Aarav Sharma",
    rollNo: "CSE-24-112",
    hostel: "Boys Hostel — Newton Campus",
    floor: "Floor 04",
    roomNo: "406",
    roomType: "2-Seat",
    bedNo: "Bed 01",
    date: "04 Dec 2026",
  },
  {
    allotId: "ALT-2026-088",
    studentName: "Ananya Sen",
    rollNo: "ECE-25-041",
    hostel: "Girls Hostel — Park Circus Campus",
    floor: "Floor 02",
    roomNo: "203",
    roomType: "1-Seat",
    bedNo: "Bed 01",
    date: "02 Dec 2026",
  },
  {
    allotId: "ALT-2026-087",
    studentName: "Priya Nair",
    rollNo: "IT-23-078",
    hostel: "Girls Hostel — Newton Campus",
    floor: "Floor 07",
    roomNo: "714",
    roomType: "3-Seat",
    bedNo: "Bed 02",
    date: "30 Nov 2026",
  },
];

const RoomAllotmentPage = () => {
  const [records, setRecords] = useState<AllotmentRecord[]>(initialAllotments);
  const [banner, setBanner] = useState<string | null>(null);

  const [form, setForm] = useState({
    studentName: "",
    rollNo: "",
    phone: "",
    hostel: "Boys Hostel — Newton Campus",
    floor: "01",
    roomType: "2-Seat",
    roomNo: "105",
    bedNo: "Bed 01",
    checkInDate: "2026-12-06",
  });

  // Get max beds based on selected room type
  const maxBeds =
    form.roomType === "1-Seat"
      ? 1
      : form.roomType === "2-Seat"
        ? 2
        : form.roomType === "3-Seat"
          ? 3
          : 4;

  const handleRoomTypeChange = (type: string) => {
    const defaultRoomSuffix =
      type === "1-Seat"
        ? "01"
        : type === "2-Seat"
          ? "05"
          : type === "3-Seat"
            ? "12"
            : "17";

    setForm({
      ...form,
      roomType: type,
      roomNo: `${Number(form.floor)}${defaultRoomSuffix}`,
      bedNo: "Bed 01",
    });
  };

  const handleFloorChange = (flr: string) => {
    const suffix = form.roomNo.slice(-2) || "05";
    setForm({
      ...form,
      floor: flr,
      roomNo: `${Number(flr)}${suffix}`,
    });
  };

  const handleAllotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.rollNo.trim()) return;

    const newEntry: AllotmentRecord = {
      allotId: `ALT-2026-0${90 + records.length}`,
      studentName: form.studentName,
      rollNo: form.rollNo.toUpperCase(),
      hostel: form.hostel,
      floor: `Floor ${form.floor}`,
      roomNo: form.roomNo,
      roomType: form.roomType,
      bedNo: form.bedNo,
      date: "06 Dec 2026",
    };

    setRecords([newEntry, ...records]);
    setBanner(
      `Allotted Room ${newEntry.roomNo} (${newEntry.bedNo}) to ${newEntry.studentName} [${newEntry.allotId}]`,
    );
    setForm({ ...form, studentName: "", rollNo: "", phone: "" });
  };

  return (
    <div className="text-black">
      {/* Top Document Header */}
      <div className="px-6 py-3.5 border-b border-black flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold text-base tracking-widest uppercase">
          02. Room &amp; Bed Allotment
        </h2>
        <span className="text-xs font-mono border border-black px-2 py-0.5">
          FORM: HMS-ALLOT-02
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
        {/* ALLOTMENT FORM */}
        <form
          onSubmit={handleAllotSubmit}
          className="border border-black bg-white"
        >
          <div className="px-4 py-2.5 border-b border-black bg-neutral-100 flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              New Bed Allotment Entry
            </h3>
            <span className="text-[11px] font-mono text-neutral-600">
              10 FLOORS • 18 ROOMS/FLR
            </span>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Student Name */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Student / Guest Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Rohan Verma"
                value={form.studentName}
                onChange={(e) =>
                  setForm({ ...form, studentName: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              />
            </div>

            {/* Roll / ID */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Student Roll / ID No. *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., CSE-26-019"
                value={form.rollNo}
                onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white uppercase focus:outline-none"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Guardian / Student Phone
              </label>
              <input
                type="tel"
                placeholder="+91 98300 XXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              />
            </div>

            {/* Hostel Selection */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Select Hostel Building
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

            {/* Floor Selection (1 to 10) */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Floor (01 – 10)
              </label>
              <select
                value={form.floor}
                onChange={(e) => handleFloorChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              >
                {Array.from({ length: 10 }, (_, i) => {
                  const flr = String(i + 1).padStart(2, "0");
                  return (
                    <option key={flr} value={flr}>
                      Floor {flr}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Room Type */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Room Category
              </label>
              <select
                value={form.roomType}
                onChange={(e) => handleRoomTypeChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-black bg-white focus:outline-none"
              >
                <option value="1-Seat">1-Seat (Rooms 01–04)</option>
                <option value="2-Seat">2-Seat (Rooms 05–11)</option>
                <option value="3-Seat">3-Seat (Rooms 12–16)</option>
                <option value="Guest (4)">Guest 4-Bed (Rooms 17–18)</option>
              </select>
            </div>

            {/* Room Number */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Room Number
              </label>
              <select
                value={form.roomNo}
                onChange={(e) => setForm({ ...form, roomNo: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white font-mono focus:outline-none"
              >
                {Array.from({ length: 18 }, (_, i) => {
                  const suffix = String(i + 1).padStart(2, "0");
                  const roomNum = `${Number(form.floor)}${suffix}`;
                  return (
                    <option key={roomNum} value={roomNum}>
                      Room {roomNum}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Bed Number */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Bed Slot
              </label>
              <select
                value={form.bedNo}
                onChange={(e) => setForm({ ...form, bedNo: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-black bg-white font-mono focus:outline-none"
              >
                {Array.from({ length: maxBeds }, (_, i) => {
                  const bed = `Bed 0${i + 1}`;
                  return (
                    <option key={bed} value={bed}>
                      {bed}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Check-In Date */}
            <div>
              <label className="block text-[11px] font-mono uppercase font-semibold mb-1">
                Allotment Effective Date
              </label>
              <input
                type="date"
                value={form.checkInDate}
                onChange={(e) =>
                  setForm({ ...form, checkInDate: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-black bg-white font-mono focus:outline-none"
              />
            </div>
          </div>

          {/* Form Submit Bar */}
          <div className="px-5 py-3 border-t border-black bg-neutral-50 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-neutral-700">
              TARGET: {form.hostel} • ROOM {form.roomNo} ({form.bedNo})
            </span>
            <button
              type="submit"
              className="px-5 py-2 bg-black text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-neutral-800 transition cursor-pointer"
            >
              Confirm Allotment →
            </button>
          </div>
        </form>

        {/* RECENT ALLOTMENTS LEDGER */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-black pb-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider">
              Recent Allotment Ledger ({records.length})
            </h3>
            <span className="text-[11px] font-mono text-neutral-600">
              CHRONOLOGICAL REGISTER
            </span>
          </div>

          <div className="border border-black overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-black text-white text-[11px] font-mono uppercase tracking-wider">
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Allot ID
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Resident Name
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Roll No.
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Hostel Building
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Room / Type
                  </th>
                  <th className="py-2.5 px-3 border-r border-neutral-700">
                    Bed
                  </th>
                  <th className="py-2.5 px-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black">
                {records.map((rec) => (
                  <tr
                    key={rec.allotId}
                    className="hover:bg-neutral-50 transition"
                  >
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {rec.allotId}
                    </td>
                    <td className="py-2.5 px-3 font-bold border-r border-black">
                      {rec.studentName}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {rec.rollNo}
                    </td>
                    <td className="py-2.5 px-3 text-xs border-r border-black">
                      {rec.hostel}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {rec.roomNo} ({rec.roomType})
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs border-r border-black">
                      {rec.bedNo}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs">
                      {rec.date}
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

export default RoomAllotmentPage;
