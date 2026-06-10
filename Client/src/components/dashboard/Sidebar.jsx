import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  Building2,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token"); // optional if you store token

    navigate("/login");
  };

  const menus = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/hr-home",
    },
    {
      title: "Employees",
      icon: Users,
      path: "/hr-home/create-employee",
    },
    {
      title: "Attendance",
      icon: CalendarDays,
      path: "/attendance",
    },
    {
      title: "Leaves",
      icon: FileText,
      path: "/leaves",
    },
    {
      title: "Departments",
      icon: Building2,
      path: "/departments",
    },
    {
      title: "Reports",
      icon: BarChart3,
      path: "/reports",
    },
    {
      title: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  return (
    <aside className="hidden lg:flex glass w-[240px] max-h-[calc(100vh-48px)] overflow-y-auto sticky top-6 rounded-[28px] p-4 flex-col justify-between border border-white/40">
      {/* TOP */}
      <div>
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-yellow-300 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            H
          </div>

          <div>
            <h1 className="text-xl font-bold text-zinc-800">
              Honic HR
            </h1>

            <p className="text-zinc-500 text-sm">
              Workforce Platform
            </p>
          </div>
        </div>

        {/* MENU */}
        <div className="space-y-1">
          {menus.map((menu, index) => {
            const Icon = menu.icon;

            const active = location.pathname === menu.path;

            return (
              <Link
                key={index}
                to={menu.path}
                className={`group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                  active
                    ? "glass-dark shadow-lg"
                    : "hover:bg-white/40"
                }`}
              >
                <Icon className="w-5 h-5 transition-all duration-300 group-hover:scale-110" />

                <span className="font-medium text-[15px]">
                  {menu.title}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* BOTTOM */}
      <div className="mt-6">
        {/* USER CARD */}
        <div className="glass rounded-3xl p-3 flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center font-bold text-white text-lg">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="overflow-hidden">
            <h4 className="font-semibold text-zinc-800 truncate text-sm">
              {user?.name || "User"}
            </h4>

            <p className="text-xs text-zinc-500 truncate">
              {user?.email || "No Email"}
            </p>
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-100/50 transition-all duration-300 cursor-pointer"
        >
          <LogOut className="w-5 h-5" />

          <span className="font-medium text-sm">
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}