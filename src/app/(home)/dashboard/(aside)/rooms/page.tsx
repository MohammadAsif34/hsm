"use client";

import { useState } from "react";

type RoomType = "1-Seat" | "2-Seat" | "3-Seat" | "Guest (4)";
type RoomStatus = "available" | "partial" | "full";

interface Room {
  id: string;
  floor: number;
  number: string;
  type: RoomType;
  capacity: number;
  occupied: number;
  status: RoomStatus;
  rent: number;
  occupants: string[];
}

interface Floor {
  floorNumber: number;
  rooms: Room[];
}

const hostels = [
  { id: "boys-newton", name: "Boys Hostel — Newton Campus", seed: 1 },
  { id: "girls-newton", name: "Girls Hostel — Newton Campus", seed: 2 },
  { id: "girls-park-circus", name: "Girls Hostel — Park Circus Campus", seed: 3 },
];

const sampleNames = [
  "Aarav Sharma",
  "Rohan Verma",
  "Siddharth Das",
  "Ananya Sen",
  "Priya Nair",
  "Vikram Roy",
  "Kabir Mehta",
  "Ishaan Ghosh",
];

const getRoomMeta = (
  index: number
): { type: RoomType; capacity: number; rent: number } => {
  if (index < 4) return { type: "1-Seat", capacity: 1, rent: 9500 }; // 01–04
  if (index < 11) return { type: "2-Seat", capacity: 2, rent: 6500 }; // 05–11
  if (index < 16) return { type: "3-Seat", capacity: 3, rent: 5000 }; // 12–16
  return { type: "Guest (4)", capacity: 4, rent: 800 }; // 17–18
};

const generateBuilding = (seed: number): Floor[] =>
  Array.from({ length: 17 }, (_, i) => {
    const floorNum = 10 - i;
    return {
      floorNumber: floorNum,
      rooms: Array.from({ length: 18 }, (_, rIndex) => {
        const suffix = String(rIndex + 1).padStart(2, "0");
        const roomNum = `${floorNum}${suffix}`;
        const { type, capacity, rent } = getRoomMeta(rIndex);

        const occupied = (floorNum + rIndex + seed) % (capacity + 1);
        const status: RoomStatus =
          occupied === 0 ? "available" : occupied === capacity ? "full" : "partial";

        const occupants = Array.from({ length: occupied }, (_, oIdx) => {
          return sampleNames[(floorNum + rIndex + oIdx + seed) % sampleNames.length];
        });

        return {
          id: roomNum,
          floor: floorNum,
          number: roomNum,
          type,
          capacity,
          occupied,
          status,
          rent,
          occupants,
        };
      }),
    };
  });

// Reusable Monochrome Room Details Modal
function RoomDetailsModal({
  room,
  hostelName,
  onClose,
}: {
  room: Room | null;
  hostelName: string;
  onClose: () => void;
}) {
  if (!room) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white text-black border-2 border-black max-w-md w-full shadow-2xl"
      >
        <div className="px-5 py-3.5 bg-black text-white flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold font-mono uppercase tracking-wider">
              Room {room.number} • Floor {String(room.floor).padStart(2, "0")}
            </h3>
            <p className="text-[11px] font-mono text-neutral-300 mt-0.5">
              {hostelName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white hover:text-neutral-300 text-xl font-mono px-2 cursor-pointer"
          >
            &times;
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-3 border border-black divide-x divide-black text-center">
            <div className="p-2.5">
              <span className="block text-[10px] font-mono uppercase text-neutral-500">
                Category
              </span>
              <span className="font-bold text-xs font-mono">{room.type}</span>
            </div>
            <div className="p-2.5">
              <span className="block text-[10px] font-mono uppercase text-neutral-500">
                Occupancy
              </span>
              <span className="font-bold text-xs font-mono">
                {room.occupied} / {room.capacity} Beds
              </span>
            </div>
            <div className="p-2.5">
              <span className="block text-[10px] font-mono uppercase text-neutral-500">
                {room.type === "Guest (4)" ? "Per Day" : "Monthly"}
              </span>
              <span className="font-bold text-xs font-mono">
                ₹{room.rent.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
              Bed Allocation Sheet
            </h4>
            <div className="space-y-1.5">
              {Array.from({ length: room.capacity }, (_, idx) => {
                const occupant = room.occupants[idx];
                return (
                  <div
                    key={idx}
                    className={`px-3 py-2 border border-black flex items-center justify-between text-xs font-mono ${
                      occupant
                        ? "bg-neutral-100 text-black"
                        : "bg-white text-black border-dashed"
                    }`}
                  >
                    <span>BED 0{idx + 1}</span>
                    <span className="font-bold">
                      {occupant ?? "[ VACANT ]"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-black bg-neutral-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-mono font-semibold uppercase border border-black bg-black text-white hover:bg-white hover:text-black transition cursor-pointer"
          >
            Close Sheet
          </button>
        </div>
      </div>
    </div>
  );
}

const RoomsAndFloorsPage = () => {
  const [selectedHostel, setSelectedHostel] = useState(hostels[0]);
  const [statusFilter, setStatusFilter] = useState<"all" | RoomStatus>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | RoomType>("all");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const floors = generateBuilding(selectedHostel.seed);

  return (
    <div className="text-black">
      {/* Top Document Header */}
      <div className="px-6 py-3.5 border-b border-black flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-base tracking-widest uppercase">
          03. Rooms &amp; Floors Elevation
        </h2>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 border border-black bg-green-500 inline-block" />
            Vacant
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 border border-black bg-amber-500 inline-block" />
            Partial
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 border border-black bg-red-500 inline-block" />
            Full
          </span>
        </div>
      </div>

      {/* Building Selector & Filter Bar */}
      <div className="px-6 py-3 border-b border-black bg-neutral-50 flex flex-wrap items-center justify-between gap-3">
        {/* Hostel Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {hostels.map((h) => {
            const active = selectedHostel.id === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setSelectedHostel(h)}
                className={`px-3 py-1.5 text-xs font-mono border border-black transition cursor-pointer ${
                  active
                    ? "bg-black text-white font-bold"
                    : "bg-white text-black hover:bg-neutral-100"
                }`}
              >
                {h.name}
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | RoomStatus)
            }
            className="px-2.5 py-1.5 border border-black bg-white focus:outline-none"
          >
            <option value="all">STATUS: ALL</option>
            <option value="available">VACANT ONLY</option>
            <option value="partial">PARTIAL ONLY</option>
            <option value="full">FULL ONLY</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "all" | RoomType)}
            className="px-2.5 py-1.5 border border-black bg-white focus:outline-none"
          >
            <option value="all">TYPE: ALL (18/FLR)</option>
            <option value="1-Seat">1-SEAT</option>
            <option value="2-Seat">2-SEAT</option>
            <option value="3-Seat">3-SEAT</option>
            <option value="Guest (4)">GUEST (4)</option>
          </select>
        </div>
      </div>

      {/* 10-Floor Building Structure */}
      <div className="p-6">
        {/* Roof */}
        <div className="py-1.5 bg-black text-white text-center text-[11px] font-mono tracking-[0.25em] uppercase border border-black">
          Terrace &amp; Overhead Water Tank — {selectedHostel.name}
        </div>

                {/* Floors 10 -> 1 */}
        <div className="border-x-2 border-black divide-y divide-black">
          {floors.map((floor) => (
            <div key={floor.floorNumber} className="flex flex-col md:flex-row">
              {/* Floor Index Column */}
              <div className="md:w-24 shrink-0 py-2 md:py-3 px-3 bg-neutral-100 border-b md:border-b-0 md:border-r border-black flex md:flex-col items-center justify-between md:justify-center font-mono">
                <span className="text-[10px] uppercase text-neutral-500">
                  Floor
                </span>
                <span className="text-lg font-bold">
                  {String(floor.floorNumber).padStart(2, "0")}
                </span>
                <span className="text-[10px] text-neutral-500">18 RMS</span>
              </div>

              {/* 18 Rooms Grid */}
              <div className="flex-1 p-2 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-1.5 bg-white">
                {floor.rooms.map((room) => {
                  const matchesStatus =
                    statusFilter === "all" || room.status === statusFilter;
                  const matchesType =
                    typeFilter === "all" || room.type === typeFilter;
                  const isDimmed = !matchesStatus || !matchesType;

                  const cellStyle =
                    room.status === "full"
                      ? "bg-red-400 text-white border-black"
                      : room.status === "partial"
                      ? "bg-amber-300 text-black border-black"
                      : "bg-green-300 text-black border-black hover:bg-neutral-100";

                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className={`p-1.5 border text-left transition cursor-pointer flex flex-col justify-between ${cellStyle} ${
                        isDimmed ? "opacity-20" : "opacity-100"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full font-mono">
                        <span className="font-bold text-xs">{room.number}</span>
                        <span className="text-[10px] opacity-80">
                          {room.occupied}/{room.capacity}
                        </span>
                      </div>

                      <span
                        className={`mt-1 text-[10px] font-mono px-1 border w-fit ${
                          room.status === "full"
                            ? "border-neutral-600 text-neutral-200"
                            : "border-black/30"
                        }`}
                      >
                        {room.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Ground Entrance */}
        <div className="py-2 bg-black text-white text-center text-xs font-mono tracking-widest uppercase border border-black">
          Main Ground Entrance &amp; Warden Desk
        </div>
      </div>

      {/* Room Details Modal */}
      <RoomDetailsModal
        room={selectedRoom}
        hostelName={selectedHostel.name}
        onClose={() => setSelectedRoom(null)}
      />
    </div>
  );
};

export default RoomsAndFloorsPage;
