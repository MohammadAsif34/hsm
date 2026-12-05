import Link from "next/link";

const hostels = [
  {
    code: "H-01",
    name: "Boys Hostel",
    campus: "Newton Campus",
    slug: "boys-hostel-newton-campus",
    floors: 10,
    totalRooms: 180,
  },
  {
    code: "H-02",
    name: "Girls Hostel",
    campus: "Newton Campus",
    slug: "girls-hostel-newton-campus",
    floors: 10,
    totalRooms: 180,
  },
  {
    code: "H-03",
    name: "Girls Hostel",
    campus: "Park Circus Campus",
    slug: "girls-hostel-park-circus-campus",
    floors: 10,
    totalRooms: 180,
  },
];

const Dashboard = () => {
  return (
    <div className="text-black">
      {/* Top Document Header */}
      <div className="px-6 py-3.5 border-b border-black flex items-center justify-between">
        <h2 className="font-bold text-base tracking-widest uppercase">
          Dashboard — Hostel Directory
        </h2>
        <span className="text-xs font-mono text-neutral-600">
          TOTAL HOSTELS: {hostels.length}
        </span>
      </div>

      {/* Hostel Cards Grid */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hostels.map((hostel) => (
          <Link
            key={hostel.slug}
            href={`/dashboard/hostel-rooms/${hostel.slug}`}
            className="group block border border-black bg-white p-5 transition hover:bg-black hover:text-white"
          >
            <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-black group-hover:border-neutral-700">
              <span>{hostel.code}</span>
              <span>
                {hostel.floors} FLR / {hostel.totalRooms} RMS
              </span>
            </div>

            <div className="mt-4">
              <p className="font-bold text-xl tracking-tight">{hostel.name}</p>
              <p className="text-sm text-neutral-600 group-hover:text-neutral-300 mt-0.5">
                {hostel.campus}
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-neutral-200 group-hover:border-neutral-800 flex items-center justify-between text-xs font-mono uppercase tracking-wider">
              <span>View Building Layout</span>
              <span>→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
