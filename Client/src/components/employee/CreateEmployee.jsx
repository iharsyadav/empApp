import { useEffect, useState } from "react";

import useFetch from "../../hooks/useFetch";

import {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
} from "../../services/employeeService";

import {
  Users,
  Building2,
  BriefcaseBusiness,
  Pencil,
  Trash2,
} from "lucide-react";

const CreateEmployee = () => {
  const { fetchData: createEmployeeData } =
    useFetch(createEmployee);

  const { fetchData: updateEmployeeData } =
    useFetch(updateEmployee);

  const { fetchData: deleteEmployeeData } =
    useFetch(deleteEmployee);

  const {
    data: employees = [],
    loading,
    error,
    fetchData: fetchEmployees,
  } = useFetch(getEmployees);

  const [editingId, setEditingId] =
    useState(null);

  const initialFormData = {
    name: "",
    email: "",
    password: "",
    role: "employee",
    employeeId: "",
    fullName: "",
    department: "",
    designation: "",
  };

  const [formData, setFormData] =
    useState(initialFormData);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await createEmployeeData(formData);

      await fetchEmployees();

      setFormData(initialFormData);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (employee) => {
    setEditingId(employee._id);

    setFormData({
      employeeId: employee.employeeId,

      fullName: employee.fullName,

      department: employee.department,

      designation: employee.designation,

      name: employee.userId?.name || "",

      email: employee.userId?.email || "",

      password: "",

      role: "employee",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateEmployeeData(
        editingId,
        formData
      );

      await fetchEmployees();

      setEditingId(null);

      setFormData(initialFormData);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEmployeeData(id);

      await fetchEmployees();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-6">

      {/* HERO */}
      <div className="glass rounded-[32px] p-5 md:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">

        {/* LEFT */}
        <div className="flex-1">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 md:w-16 md:h-16 rounded-3xl bg-gradient-to-br from-orange-400 to-yellow-300 flex items-center justify-center text-white shadow-xl">
              <Users className="w-7 h-7" />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl xl:text-5xl font-black text-zinc-800 leading-tight">
                Employee Management
              </h1>

              <p className="text-zinc-500 text-sm md:text-lg mt-2">
                Manage workforce, departments and
                employee records.
              </p>
            </div>
          </div>

          {/* STATS */}
          <div className="flex flex-wrap gap-4 mt-8">

            <div className="glass rounded-3xl px-5 py-4 min-w-[150px]">
              <h2 className="text-3xl font-black text-zinc-800">
                {employees?.length || 0}
              </h2>

              <p className="text-zinc-500 text-sm">
                Total Employees
              </p>
            </div>

            <div className="glass rounded-3xl px-5 py-4 min-w-[150px]">
              <h2 className="text-3xl font-black text-zinc-800">
                HR
              </h2>

              <p className="text-zinc-500 text-sm">
                Admin Dashboard
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden xl:flex relative items-center justify-center">

          <div className="absolute w-52 h-52 bg-yellow-200/40 rounded-full blur-3xl"></div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="employee"
            className="w-40 relative z-10 drop-shadow-2xl"
          />
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <h1 className="text-lg font-semibold">
          Loading...
        </h1>
      )}

      {/* ERROR */}
      {error && (
        <h1 className="text-red-500">
          {error}
        </h1>
      )}

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 2xl:grid-cols-[380px_1fr] gap-6 items-start">

        {/* FORM */}
        <div className="2xl:sticky 2xl:top-6">

          <form
            onSubmit={
              editingId
                ? handleUpdate
                : handleCreate
            }
            className="glass rounded-[32px] p-5 md:p-6 shadow-2xl"
          >

            {/* HEADER */}
            <div className="mb-6">

              <h1 className="text-3xl font-black text-zinc-800">
                {editingId
                  ? "Update Employee"
                  : "Create Employee"}
              </h1>

              <p className="text-zinc-500 mt-2">
                Add and manage employee details.
              </p>
            </div>

            {/* INPUTS */}
            <div className="space-y-4">

              {[
                {
                  type: "text",
                  name: "name",
                  placeholder: "User Name",
                },

                {
                  type: "email",
                  name: "email",
                  placeholder: "Email",
                },

                {
                  type: "password",
                  name: "password",
                  placeholder: "Password",
                },

                {
                  type: "text",
                  name: "employeeId",
                  placeholder: "Employee ID",
                },

                {
                  type: "text",
                  name: "fullName",
                  placeholder: "Full Name",
                },

                {
                  type: "text",
                  name: "department",
                  placeholder: "Department",
                },

                {
                  type: "text",
                  name: "designation",
                  placeholder: "Designation",
                },
              ].map((input, index) => (
                <input
                  key={index}
                  type={input.type}
                  name={input.name}
                  placeholder={
                    input.placeholder
                  }
                  value={
                    formData[input.name]
                  }
                  onChange={handleChange}
                  className="w-full h-14 rounded-full px-6 bg-white/30 border border-white/40 outline-none text-zinc-700 placeholder:text-zinc-500 focus:ring-2 focus:ring-orange-300"
                />
              ))}
            </div>

            {/* BUTTONS */}
            <div className="mt-6 space-y-3">

              <button
                type="submit"
                className="w-full h-14 rounded-full bg-zinc-900 text-white font-semibold hover:scale-[1.02] transition-all duration-300 shadow-xl"
              >
                {editingId
                  ? "Update Employee"
                  : "Create Employee"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);

                    setFormData(
                      initialFormData
                    );
                  }}
                  className="w-full h-14 rounded-full bg-red-500 text-white font-semibold hover:scale-[1.02] transition-all"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* TABLE */}
        <div className="glass rounded-[32px] overflow-hidden shadow-2xl">

          {/* HEADER */}
          <div className="p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/20">

            <div>
              <h1 className="text-3xl md:text-4xl font-black text-zinc-800 leading-tight">
                Employee Directory
              </h1>

              <p className="text-zinc-500 mt-2">
                View and manage all employee
                records.
              </p>
            </div>

            <div className="glass px-5 py-3 rounded-3xl shadow-lg">
              <span className="font-semibold">
                {employees?.length} Employees
              </span>
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px] text-left">

              <thead className="bg-white/20">
                <tr>
                  <th className="p-5">
                    Employee ID
                  </th>

                  <th className="p-5">
                    Full Name
                  </th>

                  <th className="p-5">
                    Department
                  </th>

                  <th className="p-5">
                    Designation
                  </th>

                  <th className="p-5 text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {employees?.map(
                  (employee) => (
                    <tr
                      key={employee._id}
                      className="border-t border-white/10 hover:bg-white/10 transition-all"
                    >
                      <td className="p-5 font-medium">
                        {
                          employee.employeeId
                        }
                      </td>

                      <td className="p-5">
                        {
                          employee.fullName
                        }
                      </td>

                      <td className="p-5">
                        <div className="flex items-center gap-2">

                          <Building2 className="w-4 h-4 text-zinc-500" />

                          {
                            employee.department
                          }
                        </div>
                      </td>

                      <td className="p-5">
                        <div className="flex items-center gap-2">

                          <BriefcaseBusiness className="w-4 h-4 text-zinc-500" />

                          {
                            employee.designation
                          }
                        </div>
                      </td>

                      <td className="p-5">

                        <div className="flex items-center justify-center gap-3">

                          <button
                            onClick={() =>
                              handleEdit(
                                employee
                              )
                            }
                            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-blue-500 text-white hover:scale-105 transition-all shadow-lg"
                          >
                            <Pencil className="w-4 h-4" />

                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                employee._id
                              )
                            }
                            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-red-500 text-white hover:scale-105 transition-all shadow-lg"
                          >
                            <Trash2 className="w-4 h-4" />

                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEmployee;