import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import { Mail, Lock, ArrowRight } from "lucide-react";

import { apiClient } from "../../api/apiClient";

import { ENDPOINTS } from "../../api/endpoints";

export default function Login() {
  const navigate = useNavigate();

  // =========================
  // STATE
  // =========================
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
  // LOGIN USER
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // API CALL
      const response = await apiClient(ENDPOINTS.USER.LOGIN, {
        method: "POST",

        body: JSON.stringify(formData),
      });

      console.log(response);

      // SAVE USER
      localStorage.setItem("currentUser", JSON.stringify(response));

      alert("Login Success");

      // RESET FORM
      setFormData({
        email: "",
        password: "",
      });

      // NAVIGATE
      if (response.role === "hr") {
        navigate("/hr-home");
      } else {
        navigate("/employee-home");
      }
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
        <h1 className="text-5xl font-bold text-zinc-900 mb-3">Welcome Back</h1>

        <p className="text-zinc-500 mb-8">Sign in to continue</p>

        {/* FORM */}
        <form className="space-y-5" onSubmit={handleLogin}>
          {/* EMAIL */}
          <div>
            <label className="text-sm mb-2 block text-zinc-600">Email</label>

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
            <label className="text-sm mb-2 block text-zinc-600">Password</label>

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
            Login
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* REGISTER LINK */}
        <p className="text-center mt-6 text-zinc-600">
          Don&apos;t have an account?
          <Link to="/register" className="text-orange-500 font-semibold ml-2">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
