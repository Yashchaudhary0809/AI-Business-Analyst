import { Search, Bell, Moon, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="h-[72px] bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">

      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Executive Dashboard
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Welcome back! Here's today's business overview.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search reports..."
            className="w-72 rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Dark Mode Button */}
        <button className="p-2 rounded-xl hover:bg-gray-100 transition">
          <Moon size={20} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-gray-100 transition">
          <Bell size={20} />

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            YC
          </div>

          <div className="hidden md:block">
            <h3 className="font-semibold text-gray-800">
              Yash
            </h3>

            <p className="text-xs text-gray-500">
              Business Analyst
            </p>
          </div>

          <ChevronDown size={18} className="text-gray-500" />

        </div>

      </div>
    </header>
  );
}

export default Navbar;