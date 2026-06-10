import {
  Bell,
  MessageSquare,
  Menu,
  X,
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  Building2,
  BarChart3,
  Settings,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

import { useState } from "react";

export default function Topbar() {
  const [open, setOpen] = useState(false);

  const location = useLocation();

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
    <div className="relative">

      {/* TOPBAR */}
      <div className="glass rounded-[32px] px-6 py-5 flex items-center justify-between">

        {/* LEFT */}
        <div>
          <h1 className="text-3xl font-bold text-zinc-800">
            Welcome 👋
          </h1>

          <p className="text-zinc-500 mt-1">
            Here’s your HR dashboard overview.
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">

          {/* DESKTOP ICONS */}
          <div className="hidden md:flex items-center gap-3">

            <button className="glass w-12 h-12 rounded-2xl flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </button>

            <button className="glass w-12 h-12 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden glass w-12 h-12 rounded-2xl flex items-center justify-center"
          >
            {open ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div className="lg:hidden absolute top-[110%] left-0 w-full glass rounded-[28px] p-4 z-50 shadow-2xl">

          <div className="space-y-2">

            {menus.map((menu, index) => {
              const Icon = menu.icon;

              const active =
                location.pathname === menu.path;

              return (
                <Link
                  key={index}
                  to={menu.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300
                  
                  ${
                    active
                      ? "glass-dark"
                      : "hover:bg-white/40"
                  }`}
                >
                  <Icon className="w-5 h-5" />

                  <span className="font-medium">
                    {menu.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}