import { Bell, Grid, Sparkles, Menu } from "lucide-react";
import SearchBar from "../components/Searchbar.tsx";

type TopNavBarProps = {
  onMenuClick: () => void;
  isMobileMenuOpen?: boolean;
};

export default function TopNavBar({
  onMenuClick,
  isMobileMenuOpen,
}: TopNavBarProps) {
  return (
    <header
      className={`sticky top-0 z-40 w-full h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/50 ${isMobileMenuOpen ? "hidden lg:flex" : "flex"} justify-between items-center px-4 lg:px-8 transition-all`}
    >
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>

        <SearchBar />
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <nav className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-500 mr-4">
          <a className="hover:text-indigo-600 transition-colors" href="#">
            Docs
          </a>
          <a className="hover:text-indigo-600 transition-colors" href="#">
            API
          </a>
          <a className="hover:text-indigo-600 transition-colors" href="#">
            Changelog
          </a>
        </nav>

        <button className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all">
          <Grid size={20} />
        </button>

        <button className="p-2 text-slate-500 hover:text-indigo-600 relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <button className="flex items-center gap-2 px-3 py-2 sm:px-4 text-xs font-bold text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 border border-indigo-100">
          <Sparkles size={14} />
          <span className="hidden sm:inline">Upgrade</span>
        </button>

        <img
          alt="User"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-indigo-50 shadow-sm"
          src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff"
        />
      </div>
    </header>
  );
}
