import { useState } from "react";
import {
  LayoutDashboard, FileText, ClipboardList, Users, CreditCard,
  Bell, Settings, Plus, HelpCircle, BookOpen, Building2,
  ChevronLeft, ChevronRight, X // Added X for closing mobile menu
} from "lucide-react";
import { NavLink } from "react-router-dom";

type SidebarProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Permits", icon: FileText, path: "/permits" },
  { name: "Forms", icon: ClipboardList, path: "/forms" },
  { name: "Clients", icon: Users, path: "/clients" },
  { name: "Payments", icon: CreditCard, path: "/payments" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

// Destructure isOpen and setIsOpen from props for mobile control
export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Overlay: Darkens the screen when sidebar is open on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 bg-slate-100 border-r border-slate-200 transition-all duration-300 flex flex-col p-4
          lg:sticky lg:top-0 lg:h-screen lg:z-auto
          ${isOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-20" : "lg:w-64"}
        `}
      >
        {/* Mobile Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden absolute right-4 top-4 p-2 text-slate-500"
        >
          <X size={20} />
        </button>

        {/* Desktop Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden  lg:flex absolute -right-3 top-20 bg-white border border-slate-200 rounded-full p-1 shadow-sm hover:bg-slate-50 transition-colors z-10"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Logo Section */}
        <div className="mb-8 px-2 flex items-center gap-3 overflow-hidden">
          <div className=" w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center ">
            <Building2 className="text-white w-5 h-5" />
          </div>
          <div className={`transition-all duration-300 ${isCollapsed ? "lg:opacity-0 lg:w-0" : "opacity-100"}`}>
            <h1 className="text-lg font-bold tracking-tighter text-indigo-900 whitespace-nowrap">PermitFlow</h1>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-6 space-y-1 overflow-y-auto no-scrollbar">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => setIsOpen(false)} // Close mobile menu on click
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-xl text-sm font-medium transition-all
                ${isActive ? "bg-white text-indigo-900 shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-slate-200/60"}`
              }
            >
              <item.icon className={`${isCollapsed ? "lg:mr-0" : "mr-3"} w-5 h-5 `} />
              <span className={`transition-all duration-300 ${isCollapsed ? "lg:opacity-0 lg:w-0" : "opacity-100"}`}>
                {item.name}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom Button */}
        <div className="mt-auto pt-4 border-t border-slate-200/30">
          <button className={`w-full bg-indigo-600 text-white py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2
            ${isCollapsed ? "lg:px-0" : "px-4"}`}>
            <Plus size={18} />
            <span className={isCollapsed ? "lg:hidden" : "block"}>New Permit</span>
          </button>
        </div>
      </aside>
    </>
  );
}
