import { useState } from "react";
import { Link, Links } from "react-router-dom";
import { Book, BookOpen, Folder, House, LineChart } from "lucide-react";

const navLinks = [
  { title: "Home", to: "/", id: 0, icon: House },
  { title: "Book Openings", to: "/book-openings", id: 1, icon: BookOpen },
  { title: "My Openings", to: "/my-openings", id: 2, icon: Folder },
  { title: "Analyze", to: "/analysis", id: 3, icon: LineChart },
];

const SideBar = ({ isOpen, setIsOpen }) => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      {isOpen ?? (
        <div
          className="fixed inset-0 z-60 bg-emerald-400 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside
        className={`fixed top-0 bottom-0  left-0 z-50 w-64 bg-[#16213E] flex flex-col border-r border-[#E2B96F]/40
          transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-16 items-center px-6  font-bold text-xl text-[#E2B96F] border-b border-[#E2B96F]/40">
          <img src="/book.png" alt="" className="w-7 h-7 object-contain pt-1" />
          <span>ChessBook</span>
        </div>

        <nav className="mt-6 flex-1 space-y-1 px-4">
          {navLinks.map((nl) => {
            const isActive = nl.id === activeTab;
            const Icon = nl.icon;
            return (
              <Link
                key={nl.id}
                to={nl.to}
                onClick={() => setActiveTab(nl.id)}
                className={`relative flex items-center w-full gap-4 rounded-lg px-4 py-2.5 font-medium font-base transition-all duration-200 
                ${isActive ? "bg-[#E2B96F]/40 text-[#E2B96F]" : "text-[#E2B96F]/40 hover:bg-slate-50/10"}  
                  `}
              >
                {isActive && (
                  <div className="absolute top-0 bottom-0 left-0 w-[5.5px] bg-[#E2B96F] rounded-l-md" />
                )}
                <Icon
                  size={20}
                  className={`${isActive ? "stroke-[2.5]" : "stroke-2"}`}
                />
                <span>{nl.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E2B96F]/40 p-6 text-md font-bold text-slate-500">
          <Link to={"/login"}>Login</Link>
        </div>
      </aside>
    </>
  );
};

export default SideBar;
