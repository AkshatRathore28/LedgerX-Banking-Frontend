
import React, { useState } from "react";
import LoginPageImg from "../../assets/LoginAssets/LoginPageImg.png";
import "remixicon/fonts/remixicon.css";
import { useNavigate } from "react-router-dom";
import AxioxInstance from "../../api/AxioxInstance";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("")

  const navigate = useNavigate();
  const { login } = useAuth();

  // Login API Function
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await AxioxInstance.post("/auth/login", {
        email,
        password
      });

      console.log("Login Response : ", response);
      const loggedInUser = response.data.user;

      console.log("Logged IN User : ", loggedInUser);

      // Update Global AuthContext
      login(loggedInUser);

      // Navigate according to user role
      if (loggedInUser.systemUser) {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      console.log(error);
      setError(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-dvh w-full overflow-hidden bg-[#f4f7fc] flex items-center justify-center p-3 sm:p-5">

      {/* Main Login Card */}
      <div className="w-full max-w-[1150px] h-full max-h-[760px] min-h-0 bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row">

        {/* LEFT IMAGE */}
        <div className="relative w-full h-[125px] sm:h-[180px] lg:h-full lg:w-[46%] shrink-0 overflow-hidden">

          <img
            src={LoginPageImg}
            alt="LedgerX Bank"
            className="absolute inset-0 w-full h-full  object-center"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#081d42]/90 via-[#102752]/20 to-transparent" />
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="flex-1 min-h-0 w-full lg:w-[54%] flex items-center justify-center px-5 py-4 sm:px-10 sm:py-6 lg:px-12 xl:px-16">

          <div className="w-full max-w-[440px]">

            {/* Heading */}
            <div className="mb-5 sm:mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-3">
                <i className="ri-shield-check-line"></i>
                Secure Banking Login
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102752] tracking-tight">
                Welcome Back!
              </h1>

              <p className="text-gray-500 mt-2 text-sm">
                Sign in to continue to your LedgerX account.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={handleLogin}>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Email or Mobile Number
                </label>

                <div className="relative group">
                  <i className="ri-user-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-400 group-focus-within:text-blue-600"></i>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} // Set Entered Value of email input.
                    required
                    autoComplete="email"
                    placeholder="Enter email or mobile number"
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Password
                </label>

                <div className="relative group">
                  <i className="ri-lock-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-400 group-focus-within:text-blue-600"></i>

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="w-full h-12 pl-12 pr-12 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-gray-400 hover:text-blue-600"
                  >
                    <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} />
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                  {error}
                </p>
              )}

              {/* Remember + Forgot */}
              <div className="flex items-center justify-end gap-2">

                <button
                  type="button"
                  className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700"
                  onClick={() => navigate("/forgot-password")}
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-lg shadow-blue-200 transition flex items-center justify-center gap-2"
              >
                {loading ? "Signing In..." : "Sign In"}
                {!loading && <i className="ri-arrow-right-line"></i>}

              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 py-1">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">
                  OR CONTINUE WITH
                </span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              {/* Social Login */}
              <div
                className="grid grid-cols-2 gap-3"
                onClick={() => alert("This Feature Currently Not Available, Please Login with Email & Password")}
              >

                <button
                  type="button"
                  className="h-11 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-2 transition"
                >
                  <i className="ri-google-fill text-xl text-[#4285F4]"></i>
                  <span className="text-sm font-semibold text-slate-600">
                    Google
                  </span>
                </button>

                <button
                  type="button"
                  className="h-11 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-2 transition"
                >
                  <i className="ri-microsoft-fill text-xl text-[#0078D4]"></i>
                  <span className="text-sm font-semibold text-slate-600">
                    Microsoft
                  </span>
                </button>

              </div>

              {/* Sign Up */}
              <p className="text-center text-xs sm:text-sm text-gray-500 pt-1">
                Don't have an account?

                <button
                  type="button"
                  className="cursor-pointer ml-1.5 font-bold text-blue-600 hover:text-blue-700"
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </p>

              {/* Footer */}
              <div className="flex items-center justify-center gap-2 text-[10px] sm:text-xs text-gray-400 pt-1">
                <i className="ri-shield-check-line text-emerald-500 text-base"></i>
                Your information is protected with secure encryption.
              </div>

            </form>
          </div>
        </div>
      </div>
    </div >
  );
};

export default Login;
