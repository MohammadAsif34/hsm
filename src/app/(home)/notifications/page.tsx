import { Megaphone } from "lucide-react";

const NotificationsPage = () => {
  return (
    <>
      <section className="p-4 lg:px-12">
        <div className="border rounded-md overflow-hidden">
          <div className="p-4 font-extrabold text-xl bg-black text-white">
            <Megaphone className="inline-block mr-2" />
            Notifications & Guidelines
          </div>
          <div className="min-h-96 flex justify-center items-center flex-col">
            <Megaphone size={72} className="text-neutral-500" />
            <p className="py-4 font-bold text-neutral-500 text-3xl">Notification</p>
          </div>
        </div>
      </section>
    </>
  );
};
export default NotificationsPage;
