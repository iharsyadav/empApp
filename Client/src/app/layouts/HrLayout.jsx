import { Outlet } from "react-router-dom";

import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

const HrLayout = () => {
  return (
    <div className="min-h-screen p-3 md:p-5 xl:p-6 flex gap-4 xl:gap-6">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <main className="flex-1 min-w-0">

        {/* TOPBAR */}
        <Topbar />

        {/* PAGE CONTENT */}
        <div className="mt-4 md:mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default HrLayout;