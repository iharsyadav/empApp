import { useState } from "react";
import { Outlet } from "react-router-dom";

import EmployeeSidebar from "../../components/employees/EmployeeSidebar";
import EmployeeTopbar from "../../components/employees/EmployeeTopbar";

export default function EmployeeLayout() {
  const employee = JSON.parse(localStorage.getItem("currentUser"));

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen p-4 lg:p-6">
      <div className="flex gap-6">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <EmployeeSidebar employee={employee} />
        </div>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-[9999] lg:hidden">
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar RIGHT */}
            <div
              className="
    absolute
    right-3
    top-30
    z-[9999]
    animate-slide-in-right
  "
            >
              <EmployeeSidebar employee={employee} />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1">
          <EmployeeTopbar employee={employee} setSidebarOpen={setSidebarOpen} />

          <div className="mt-6">
            <Outlet context={{ employee }} />
          </div>
        </div>
      </div>
    </div>
  );
}
