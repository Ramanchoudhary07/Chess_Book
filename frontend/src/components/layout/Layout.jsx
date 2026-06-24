import React, { useState } from "react";
import SideBar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = ({ children }) => {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  return (
    <div className="w-full h-screen flex overflow-hidden bg-[#1A1A2E]">
      <SideBar isOpen={isSideBarOpen} setIsOpen={setIsSideBarOpen} />
      <div className="flex flex-1 flex-col overflow-hidden min-h-0">
        <Navbar setIsOpen={setIsSideBarOpen} />
        <main className="flex-1 overflow-hidden min-h-0">
          {/* p-4 sm:p-4 lg:p-6 */}
          <div className="mx-auto max-w-7xl h-full min-h-0">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
