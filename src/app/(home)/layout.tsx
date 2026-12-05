import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import React from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <main className="w-full h-screen flex flex-col">
        <Header />
        <main className="bg-white flex-1">{children}</main>
        <Footer />
      </main>
    </>
  );
};
export default HomeLayout;
