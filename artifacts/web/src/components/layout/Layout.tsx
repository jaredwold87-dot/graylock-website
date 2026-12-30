import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useLocation } from "wouter";
import { MobileContactBar } from "./MobileContactBar";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return (
    <div className="app-fade-in min-h-screen flex flex-col bg-[#0F0F0F]">
      <Navbar />
      {/* Page headers start below the fixed menu bar (64px mobile, 114px desktop).
          The homepage hero already makes this offset itself. */}
      <main className={location === "/" ? "flex-grow" : "flex-grow pt-16 md:pt-[114px]"}>
        {children}
      </main>
      <Footer />
      {location === "/" && <MobileContactBar />}
    </div>
  );
}
