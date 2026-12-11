import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen min-w-[320px] bg-[linear-gradient(180deg,#f4f7ff_0%,#eef3ff_100%)] font-sans leading-normal text-[#192334]">
      <main className="mx-auto w-[min(1180px,calc(100%_-_32px))] pb-10 max-[560px]:w-[calc(100%_-_20px)]">
        <Navbar />
        {children}
        <Footer />
      </main>
    </div>
  );
}
