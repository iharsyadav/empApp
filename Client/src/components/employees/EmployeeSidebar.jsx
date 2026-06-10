import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Receipt,
  User,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { NavLink } from "react-router-dom";

export default function EmployeeSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");

    navigate("/");
  };
  const links = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={18} />,
      path: "/employee-home",
    },
    {
      name: "Attendance",
      icon: <CalendarDays size={18} />,
      path: "/employee-home/attendance",
    },
    {
      name: "Tasks",
      icon: <ClipboardList size={18} />,
      path: "/employee-home/tasks",
    },
    {
      name: "Leaves",
      icon: <Receipt size={18} />,
      path: "/employee-home/leaves",
    },
    {
      name: "Profile",
      icon: <User size={18} />,
      path: "/employee-home/profile",
    },
  ];

  return (
    <aside
      className="
    glass
    rounded-[28px]
    w-[220px]
    sm:w-[240px]
    lg:w-[320px]
    p-4
    lg:p-6
    flex
    flex-col
  "
    >
      <div>
        <h2 className="sm:text-3xl text-5xl font-bold text-zinc-900 mb-2">
          Honic
        </h2>

        <p className="text-zinc-500 mb-10">Employee Panel</p>

        <div className="space-y-3">
          {links.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/employee-home"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-white/60 shadow-lg font-semibold text-zinc-900"
                    : "hover:bg-white/30 text-zinc-700"
                }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="
    w-full
    flex
    items-center
    gap-3
    px-3
    py-3
    rounded-xl
    text-red-500
    hover:bg-red-500/10
    transition
  "
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}
