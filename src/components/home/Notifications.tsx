import { Megaphone } from "lucide-react";
import Link from "next/link";

const Notifications = () => {
  const item = [
    { id: 1, label: "Vist Notifications Section", link: "/notifications" },
    { id: 2, label: "Application Guidelines", link: "" },
    { id: 3, label: "User Manual for Hostel Application", link: "" },
    { id: 4, label: "Helpline", link: "" },
  ];
  return (
    <>
      <section className=" my-4 rounded-md border-l-6 border text-black overflow-hidden">
        <div className="p-4 font-extrabold text-xl bg-neutral-300">
          <Megaphone className="inline-block mr-2" />
          Notifications & Guidelines
        </div>
        <div className="p-4 px-8 text-neutral-800 ">
          {item.map((i, idx) => (
            <Link
              key={i.id}
              href={i.link}
              className="w-fit py-1 block font-semibold hover:text-black hover:underline "
            >
              {i.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};
export default Notifications;
