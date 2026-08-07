"use client";

import { useEffect, useState } from "react";
import { Bell, ChevronDown, Search } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 flex w-full items-center justify-between px-4 py-3 [text-shadow:0_1px_3px_rgba(0,0,0,0.6)] transition-colors duration-500 sm:px-8 sm:py-4 ${
        isScrolled
          ? "bg-[#141414] shadow-lg shadow-black/40"
          : "bg-gradient-to-b from-black/40 via-black/10 to-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        {/* Logo placeholder */}
        <a href="#" className="select-none text-2xl font-black tracking-wide text-red-600 sm:text-3xl">
          CINEWAVE
        </a>

        <ul className="hidden items-center gap-4 text-sm font-medium text-gray-200 md:flex">
          <li className="cursor-pointer text-white transition-colors hover:text-gray-300">Home</li>
          <li className="cursor-pointer transition-colors hover:text-gray-300">TV Shows</li>
          <li className="cursor-pointer transition-colors hover:text-gray-300">Movies</li>
          <li className="cursor-pointer transition-colors hover:text-gray-300">New &amp; Popular</li>
          <li className="cursor-pointer transition-colors hover:text-gray-300">My List</li>
        </ul>
      </div>

      <div className="flex items-center gap-4 text-gray-200 sm:gap-5">
        <Search className="hidden h-5 w-5 cursor-pointer transition-colors hover:text-gray-300 sm:block" />
        <Bell className="hidden h-5 w-5 cursor-pointer transition-colors hover:text-gray-300 sm:block" />

        {/* Avatar placeholder */}
        <button className="flex items-center gap-1 sm:gap-2" aria-label="User profile menu">
          <span className="h-8 w-8 shrink-0 overflow-hidden rounded-md bg-gradient-to-br from-sky-500 to-indigo-600 ring-1 ring-white/10 sm:h-9 sm:w-9" />
          <ChevronDown className="hidden h-4 w-4 text-gray-200 sm:block" />
        </button>
      </div>
    </nav>
  );
}
