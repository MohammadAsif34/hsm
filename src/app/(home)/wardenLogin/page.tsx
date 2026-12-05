"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import { useRouter } from "next/navigation";

const WardenLogin = () => {
  const navigate = useRouter();
  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("login successfull.");
    navigate.replace("/dashboard");
  };
  return (
    <>
      <section className="w-full h-full flex justify-center items-center  text-black">
        <form
          action=""
          className="w-xl min-h-64 p-8 px-12 border rounded-2xl"
          onSubmit={handleSubmit}
        >
          <h2 className="my-2 text-4xl font-extrabold tracking-tight border-l-6 pl-3 rounded-sm ">
            Warden Sign in
          </h2>
          <p className="mt-4 mb-8 text-neutral-600">
            Manage student record without messed.
          </p>
          <label htmlFor="">Username</label>
          <input
            type="text"
            className="w-full h-10 mb-4 mt-2 bg-neutral-300 rounded-md px-4"
            required
          />
          <label htmlFor="">Password</label>
          <input
            type="password"
            className="w-full h-10 mb-4 mt-2 bg-neutral-300 rounded-md px-4"
            required
          />

          <button
            type="submit"
            className="w-full h-10 mt-4 rounded-md bg-black text-white "
          >
            Sign in <ArrowRight size={18} className="inline-block mr-2" />
          </button>
          <Link
            href={""}
            className="mt-2 mb-6 inline-block text-blue-500 hover:underline"
          >
            forget-password
          </Link>
          <Link
            href={"/home"}
            className="w-full h-10 mt-4 rounded-md bg-neutral-300 flex justify-center items-center "
          >
            <ArrowLeft size={18} className="mr-2" />
            Back to Home
          </Link>
        </form>
      </section>
    </>
  );
};
export default WardenLogin;
