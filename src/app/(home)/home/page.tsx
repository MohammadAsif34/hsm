import Notifications from "@/components/home/Notifications";
import { ArrowRight, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Home = () => {
  return (
    <>
      <section className="w-full lg:px-12 py-4">
        <div className="mt-4 mb-8 p-4 text-white  bg-black min-h-64 rounded-2xl flex">
          <div className="p-8 flex-1">
            <div className="flex space-x-4 items-center">
              <Image
                src={"/icons/logo.png"}
                alt="logo"
                height={64}
                width={64}
                className="rounded-full object-center object-cover"
              />
              <div className="text-center">
                <p className="font-extrabold text-2xl tracking-widest">
                  ALIAH UNIVERSITY
                </p>
                <p className="tracking-wide">Hostel Management</p>
              </div>
            </div>
            <p className="font-thin my-12 text-xl text-neutral-400 italic font-mono">
              "Manage your hostel in one simple place. <br />
              From check-ins to fees, run everything smoothly"
            </p>
            <div className="py-4">
              <button className="px-6!  py-2! rounded-full! button bg-white text-black text-xl font-bold ">
                Guidelines
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center items-center ">
            <Link href={"/wardenLogin"} className="">
              <div className=" w-sm px-8  py-4 bg-white text-black  hover:-translate-y-2 transition-all hover:shadow-md shadow-gray-500 rounded-2xl ">
                <div className="w-12 h-12 my-4 bg-neutral-300 rounded-full flex justify-center items-center">
                  <User />
                </div>
                <p className="mb-8 font-bold text-xl">Warden Sign in</p>
                <p className="mb-2 text-neutral-500">Manage record efficiently</p>

                <p className=" font-semibold text-neutral-700">
                  Sign in <ArrowRight size={18} className="inline" />
                </p>
              </div>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {/* <Link href={"/studentLogin"} className="">
            <div className="min-h-40 px-8  py-4 border-2 border-neutral-500 hover:-translate-y-2 transition-all hover:shadow-md hover:border-black shadow-gray-500 rounded-2xl ">
              <div className="w-12 h-12 my-2 bg-neutral-200 rounded-full flex justify-center items-center">
                <User />
              </div>
              <p className="mb-8 font-bold text-xl">Register Student</p>

              <p className=" font-semibold text-neutral-700">
                Sign in <ArrowRight size={18} className="inline" />
              </p>
            </div>
          </Link> */}
          {/* <Link href={"/studentLogin"}>
            <div className="min-h-40 px-8  py-4 border-2 border-neutral-500 shadow rounded-2xl hover:shadow-sm">
              <div className="w-12 h-12 my-2 bg-neutral-200 rounded-full flex justify-center items-center">
                <User />
              </div>
              <p className="mb-8 font-bold text-xl">Register Student</p>

              <p className=" font-semibold text-neutral-700">
                Sign in <ArrowRight size={18} className="inline" />
              </p>
            </div>
          </Link> */}
          {/* <Link href={"/studentLogin"}>
            <div className="min-h-40 px-8  py-4 border-2 border-neutral-500 shadow rounded-2xl hover:shadow-sm">
              <div className="w-12 h-12 my-2 bg-neutral-200 rounded-full flex justify-center items-center">
                <User />
              </div>
              <p className="mb-8 font-bold text-xl">Register Student</p>

              <p className=" font-semibold text-neutral-700">
                Sign in <ArrowRight size={18} className="inline" />
              </p>
            </div>
          </Link> */}
        </div>
        <Notifications />
      </section>
    </>
  );
};
export default Home;
