import StatsCard from "../components/dashboard/StatsCard";

import AttendanceChart from "../components/dashboard/AttendanceChart";

import ProfileCard from "../components/dashboard/ProfileCard";

import LeaveCard from "../components/dashboard/LeaveCard";

import CreateEmployee from "../components/employee/CreateEmployee";
import EmployeeTable from "../components/employee/EmployeeTable";

export default function HrDashboard() {
  return (
    <div className="space-y-6">
      {/* CREATE EMPLOYEE */}
      <div className="mt-2">
       <EmployeeTable/>
      </div>
    </div>
  );
}
