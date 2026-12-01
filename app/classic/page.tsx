"use client";

import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/ui/Footer";

export default function ClassicPortfolioPage() {
  return <main className="classic-site relative min-h-screen overflow-x-hidden">
    <div className="classic-atmosphere" aria-hidden="true" />
    <div className="relative z-10"><Navbar /><Hero /><About /><Skills /><Projects /><Achievements /><Contact /><Footer /></div>
  </main>;
}
