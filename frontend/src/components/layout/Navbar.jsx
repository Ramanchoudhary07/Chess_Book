import { Menu } from "lucide-react";
import React from "react";

const Navbar = ({ setIsOpen }) => {
  return (
    <header
      className="sticky h-16 flex items-center justify-between border-b border-[#E2B96F]/40
    shadow-sm bg-[#16213E] px-4 sm:px-6 lg:px-8 "
    >
      <button className="h-9 w-9" onClick={() => setIsOpen(true)}>
        <Menu className="text-[#E2B96F] lg:hidden" />
      </button>
      <div className="flex gap-4 text-[#E2B96F]">
        <button>Notifications</button>
        <div>R</div>
      </div>
    </header>
  );
};

export default Navbar;
