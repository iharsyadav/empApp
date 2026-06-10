import {
  Building2,
  BriefcaseBusiness,
} from "lucide-react";

import { useEffect } from "react";

import useFetch from "../../hooks/useFetch";

import { getEmployees } from "../../services/employeeService";

export default function EmployeeTable() {

  // FETCH EMPLOYEES
  const {
    data ,
    loading,
    error,
    fetchData: fetchEmployees,
  } = useFetch(getEmployees);

const employees = data || [];
  // GET DATA
  useEffect(() => {
    fetchEmployees();
  }, []);

  // LOADING
  if (loading) {
    return (
      <div className="glass rounded-[32px] p-10 text-center">
        <h1 className="text-2xl font-bold text-zinc-700">
          Loading Employees...
        </h1>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div className="glass rounded-[32px] p-10 text-center">
        <h1 className="text-xl font-semibold text-red-500">
          {error}
        </h1>
      </div>
    );
  }

  return (
    <div className="glass rounded-[32px] overflow-hidden shadow-2xl">

      {/* HEADER */}
      <div className="p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/20">

        <div>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-800">
            Employee Directory
          </h1>

          <p className="text-zinc-500 mt-2">
            View all employee records.
          </p>
        </div>

        <div className="glass px-5 py-3 rounded-3xl shadow-lg">
          <span className="font-semibold">
            {employees.length} Employees
          </span>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[700px] text-left">

          <thead className="bg-white/20">
            <tr>
              <th className="p-5">Employee ID</th>

              <th className="p-5">Full Name</th>

              <th className="p-5">Department</th>

              <th className="p-5">Designation</th>
            </tr>
          </thead>

          <tbody>

            {employees?.map((employee) => (
              <tr
                key={employee._id}
                className="border-t border-white/10 hover:bg-white/10 transition-all"
              >
                <td className="p-5 font-medium">
                  {employee.employeeId}
                </td>

                <td className="p-5">
                  {employee.fullName}
                </td>

                <td className="p-5">

                  <div className="flex items-center gap-2">

                    <Building2 className="w-4 h-4 text-zinc-500" />

                    {employee.department}
                  </div>
                </td>

                <td className="p-5">

                  <div className="flex items-center gap-2">

                    <BriefcaseBusiness className="w-4 h-4 text-zinc-500" />

                    {employee.designation}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}