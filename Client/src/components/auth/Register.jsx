import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { User, Mail, Lock, ArrowRight } from "lucide-react";

import { apiClient } from "../../api/apiClient";

import { ENDPOINTS } from "../../api/endpoints";

export default function Register() {
  const navigate = useNavigate();

  // =========================
  // STATE
  // =========================
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // REGISTER USER
  // =========================
  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      // API CALL
      const response = await apiClient(
        ENDPOINTS.USER.REGISTER,
        {
          method: "POST",

          body: JSON.stringify(formData),
        }
      );

      console.log(response);

      alert("Account Created Successfully");

      // RESET FORM
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "employee",
      });

      // REDIRECT LOGIN
      navigate("/login");

    } catch (error) {

      console.log(error);

      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4">

      {/* BLOBS */}
      <div className="blob bg-cyan-300 w-[500px] h-[500px] top-[-120px] left-[-120px]" />

      <div className="blob bg-orange-300 w-[500px] h-[500px] top-[-120px] right-[-120px]" />

      <div className="blob bg-yellow-200 w-[600px] h-[600px] bottom-[-220px] left-1/2 -translate-x-1/2" />

      {/* CARD */}
      <div className="glass relative z-10 w-full max-w-[540px] rounded-[40px] p-10">

        {/* TITLE */}
        <h1 className="text-5xl font-bold text-zinc-900 mb-3">
          Create Account
        </h1>

        <p className="text-zinc-500 mb-8">
          Register your account
        </p>

        {/* FORM */}
        <form
          className="space-y-5"
          onSubmit={handleRegister}
        >

          {/* NAME */}
          <div>

            <label className="text-sm mb-2 block text-zinc-600">
              Full Name
            </label>

            <div className="glass rounded-2xl px-4 py-4 flex items-center gap-3">

              <User className="w-5 h-5 text-zinc-500" />

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-zinc-700
                  placeholder:text-zinc-400
                "
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>

            <label className="text-sm mb-2 block text-zinc-600">
              Email
            </label>

            <div className="glass rounded-2xl px-4 py-4 flex items-center gap-3">

              <Mail className="w-5 h-5 text-zinc-500" />

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-zinc-700
                  placeholder:text-zinc-400
                "
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>

            <label className="text-sm mb-2 block text-zinc-600">
              Password
            </label>

            <div className="glass rounded-2xl px-4 py-4 flex items-center gap-3">

              <Lock className="w-5 h-5 text-zinc-500" />

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-zinc-700
                  placeholder:text-zinc-400
                "
              />
            </div>
          </div>

          {/* ROLE */}
          <div>

            <label className="text-sm mb-2 block text-zinc-600">
              Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="
                glass
                w-full
                rounded-2xl
                px-4
                py-4
                outline-none
                text-zinc-700
              "
            >
              <option value="employee">
                Employee
              </option>

              <option value="hr">
                HR Admin
              </option>
            </select>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="
              w-full
              rounded-full
              py-4
              bg-gradient-to-r
              from-orange-400
              to-yellow-300
              text-white
              font-semibold
              flex items-center
              justify-center
              gap-2
              transition-all
              duration-300
              hover:scale-[1.02]
            "
          >
            Register

            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}