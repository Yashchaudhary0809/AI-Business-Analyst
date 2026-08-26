import {
  Home,
  Upload,
  BarChart3,
  Bot,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", icon: Home, path: "/dashboard" },
  { label: "Upload CSV", icon: Upload, path: "/upload" },
  { label: "Analytics", icon: BarChart3, path: "/analytics" },
  { label: "AI Insights", icon: Bot, path: "/ai" },
  { label: "Reports", icon: FileText, path: "/reports" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col shadow-xl shrink-0">

      {/* Logo */}
      <div className="px-6 py-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={22} />
          </div>

          <div>
            <h1 className="text-lg font-bold">AI BI Platform</h1>
            <p className="text-xs text-slate-400">
              Executive Dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={20} />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 px-6 py-5">
        <div className="text-sm text-slate-300">
          Logged in
        </div>

        <div className="font-semibold mt-1">
          Yash Chaudhary
        </div>

        <button
          onClick={handleLogout}
          className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium hover:bg-red-700 transition"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;