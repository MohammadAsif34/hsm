"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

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
  monthlyRent: number;
  occupants: string[];
}

interface Floor {
  floorNumber: number;
  rooms: Room[];
}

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
  if (index < 4) return { type: "1-Seat", capacity: 1, rent: 9500 };
  if (index < 11) return { type: "2-Seat", capacity: 2, rent: 6500 };
  if (index < 16) return { type: "3-Seat", capacity: 3, rent: 5000 };
  return { type: "Guest (4)", capacity: 4, rent: 800 };
};

const buildingFloors: Floor[] = Array.from({ length: 10 }, (_, i) => {
  const floorNum = 10 - i;
  return {
    floorNumber: floorNum,
    rooms: Array.from({ length: 18 }, (_, rIndex) => {
      const roomSuffix = String(rIndex + 1).padStart(2, "0");
      const roomNum = `${floorNum}${roomSuffix}`;
      const { type, capacity, rent } = getRoomMeta(rIndex);

      const occupied = (floorNum + rIndex) % (capacity + 1);
      const status: RoomStatus =
        occupied === 0 ? "available" : occupied === capacity ? "full" : "partial";

      const occupants = Array.from({ length: occupied }, (_, oIdx) => {
        return sampleNames[(floorNum + rIndex + oIdx) % sampleNames.length];
      });

      return {
        id: roomNum,
        floor: floorNum,
        number: roomNum,
        type,
        capacity,
        occupied,
        status,
        monthlyRent: rent,
        occupants,
      };
    }),
  };
});

const statusStyles: Record<RoomStatus, string> = {
  available:
    "bg-emerald-50 border-emerald-500 text-emerald-950 hover:bg-emerald-100",
  partial: "bg-amber-50 border-amber-500 text-amber-950 hover:bg-amber-100",
  full: "bg-rose-50 border-rose-500 text-rose-950 hover:bg-rose-100",
};

// Reusable Modal Component in the same file
function RoomDetailsModal({
  room,
  onClose,
}: {
  room: Room | null;
  onClose: () => void;
}) {
  if (!room) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200"
      >
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">Room {room.number}</h3>
            <p className="text-xs text-slate-300">
              Floor {room.floor} • {room.type}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer"
          >
            &times;
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <span className="block text-[11px] text-slate-500">Status</span>
              <span className="font-bold text-sm capitalize text-slate-800">
                {room.status === "available" ? "Vacant" : room.status}
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <span className="block text-[11px] text-slate-500">Beds</span>
              <span className="font-bold text-sm text-slate-800">
                {room.occupied} / {room.capacity}
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <span className="block text-[11px] text-slate-500">
                {room.type === "Guest (4)" ? "Per Day" : "Monthly"}
              </span>
              <span className="font-bold text-sm text-slate-800">
                ₹{room.monthlyRent.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Bed Allocation
            </h4>
            <div className="space-y-2">
              {Array.from({ length: room.capacity }, (_, idx) => {
                const occupant = room.occupants[idx];
                return (
                  <div
                    key={idx}
                    className={`px-3 py-2 rounded-lg border flex items-center justify-between text-sm ${
                      occupant
                        ? "bg-slate-50 border-slate-200 text-slate-800"
                        : "bg-emerald-50 border-emerald-200 text-emerald-800"
                    }`}
                  >
                    <span className="font-medium">Bed {idx + 1}</span>
                    <span className="font-semibold">
                      {occupant ?? "Available"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const HostelRooms = () => {
  const { id } = useParams<{ id: string }>();
  const hostelName = id?.split("-").join(" ");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  return (
    <div className="min-h-screen bg-slate-100 pb-12">
      {/* Header */}
      <div className="bg-neutral-900 text-white px-6 py-4 shadow flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-bold text-xl capitalize">
          {hostelName} — 10-Floor Layout (180 Rooms)
        </h2>

        <div className="flex flex-wrap gap-4 text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-emerald-500" /> Vacant
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-amber-500" /> Partial
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-rose-500" /> Full
          </span>
        </div>
      </div>

      {/* Building Elevation */}
      <div className="max-w-7xl mx-auto mt-6 px-4">
        <div className="h-7 bg-slate-700 rounded-t-xl border-b-4 border-slate-900 flex items-center justify-center text-xs text-slate-300 tracking-widest uppercase font-semibold">
          Terrace &amp; Overhead Tank
        </div>

        <div className="border-x-8 border-slate-700 bg-slate-200 divide-y-4 divide-slate-400 shadow-2xl">
          {buildingFloors.map((floor) => (
            <div
              key={floor.floorNumber}
              className="flex flex-col md:flex-row bg-white hover:bg-slate-50 transition"
            >
              <div className="md:w-24 shrink-0 py-2 md:py-4 px-3 bg-slate-100 border-b md:border-b-0 md:border-r-2 border-slate-300 flex md:flex-col items-center justify-between md:justify-center">
                <span className="text-[11px] font-semibold text-slate-500 uppercase">
                  Floor
                </span>
                <span className="text-xl font-extrabold text-slate-800">
                  {floor.floorNumber}
                </span>
                <span className="text-[10px] text-slate-400">18 Rooms</span>
              </div>

              <div className="flex-1 p-2.5 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-2">
                {floor.rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-1.5 rounded border-2 text-left transition cursor-pointer flex flex-col justify-between ${statusStyles[room.status]}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold text-xs">{room.number}</span>
                      <span className="text-[10px] font-semibold opacity-75">
                        {room.occupied}/{room.capacity}
                      </span>
                    </div>

                    <span
                      className={`mt-1 text-[10px] font-medium px-1 py-0.5 rounded w-fit ${
                        room.type === "Guest (4)"
                          ? "bg-purple-200 text-purple-900 font-semibold"
                          : "bg-black/5"
                      }`}
                    >
                      {room.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="h-12 bg-slate-800 rounded-b-lg flex items-center justify-center">
          <div className="w-36 h-9 bg-amber-600 border-x-2 border-t-2 border-amber-300 rounded-t text-xs text-white font-bold tracking-wider flex items-center justify-center shadow-inner">
            MAIN ENTRANCE
          </div>
        </div>
      </div>

      {/* Modal replacing alert() */}
      <RoomDetailsModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
      />
    </div>
  );
};

export default HostelRooms;
