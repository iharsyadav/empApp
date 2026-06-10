import { useState } from "react";
import {
  User,
  LogOut,
  Menu,
  ChevronDown,
} from "lucide-react";

export default function EmployeeTopbar({
  employee,
  setSidebarOpen,
}) {
  const [open, setOpen] = useState(false);

  const today = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="glass rounded-3xl p-5 lg:p-6">
      <div className="flex justify-between items-start">
        {/* LEFT */}
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-zinc-900">
            Welcome Back,
          </h1>

          <h2 className="text-2xl lg:text-3xl font-bold text-orange-500 mt-1">
            {employee?.fullName}
          </h2>

          <p className="text-zinc-500 mt-2">
            {today}
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          {/* MOBILE MENU BUTTON */}
          <button
            className="
              lg:hidden
              glass
              w-11
              h-11
              rounded-xl
              flex
              items-center
              justify-center
            "
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          {/* PROFILE DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="
                glass
                flex
                items-center
                gap-3
                px-3
                py-2
                rounded-2xl
                hover:scale-[1.02]
                transition-all
              "
            >
              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-gradient-to-r
                  from-orange-400
                  to-yellow-400
                  flex
                  items-center
                  justify-center
                  text-white
                  font-bold
                "
              >
                {employee?.fullName?.charAt(0)}
              </div>

              <ChevronDown size={16} />
            </button>

            {open && (
              <div
                className="
                  absolute
                  right-0
                  top-full
                  mt-2
                  w-60
                  glass
                  rounded-2xl
                  p-2
                  z-[9999]
                  shadow-xl
                "
              >
                <div className="px-3 py-3 border-b border-white/20">
                  <p className="font-semibold">
                    {employee?.fullName}
                  </p>

                  <p className="text-sm text-zinc-500">
                    {employee?.designation}
                  </p>
                </div>

                <button
                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    px-3
                    py-3
                    rounded-xl
                    hover:bg-white/20
                    transition
                  "
                >
                  <User size={18} />
                  Profile
                </button>

                <button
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
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}