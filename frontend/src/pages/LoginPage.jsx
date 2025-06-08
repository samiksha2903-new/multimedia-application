import React, { useState } from "react";
import { Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { loginSchema } from "../lib/schemaValidation";
import { useAuthStore } from "../store/useAuthStore";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const { login, isLoggingIn} = useAuthStore();
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.format();

      if(fieldErrors.email) toast.error(fieldErrors.email?._errors[0]);
      if(fieldErrors.password) toast.error(fieldErrors.password?._errors[0]);
    } else {
      console.log("login data result:- ", result.data);
      login(result.data);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 w-full">

      {/* Right Side */}

      <AuthImagePattern
        title="Join our community"
        subtitle="Continue where you left off — post updates and watch videos seamlessly."
      />

      <div className="max-w-xl space-y-8 sm:ml-24 py-12">
        {/* Left Side */}
        <div className="flex flex-col justify-center items-center p-6 sm:p-12 w-full gap-3">
          <div className="flex flex-col items-center w-full text-center gap-4">
            <div
              className="h-12 w-32 rounded-xl bg-primary/10 flex items-center justify-center 
            group-hover:bg-primary/10 transition-colors"
              style={{ fontFamily: "Dancing Script" }}
            >
              <span className="text-cyan-500 font-extrabold text-4xl tracking-tighter">
                stream
              </span>
              <span className="text-3xl font-bold">X</span>
            </div>

            <div>
              <h4>Welcome Back</h4>
              <p className="text-base-content/60  text-base">
                Sign in to your account
              </p>
            </div>
          </div>
          <form className="space-y-6 w-full flex flex-col gap-2.5 text-base-content/60 " onSubmit={handleSubmit}>
            <div className="w-full">
              <label className="font-semibold text-[1.03rem]">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                  <Mail className="size-4.5" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="border-1 border-gray-600 rounded-1 h-9.5 pl-10 w-full text-[initial]"
                  placeholder="johndoe@email.com"
                />
              </div>
            </div>

            <div className="w-full">
              <label className="font-semibold text-[1.03rem]">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                  <Lock className="size-4.5" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="border-1 border-gray-600 rounded-1 h-9.5 w-full pl-10 text-[initial]"
                  placeholder="••••••••"
                />
                <button 
                type="button"
                className="absolute right-0 inset-y-0 pr-3"
                onClick={() => setShowPassword(!showPassword)}
                >
                  {
                    showPassword ? (
                      <Eye className="size-4.5"/>
                    ) : (
                      <EyeOff className="size-4.5" />
                    )
                  }
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500/80 p-2 font-medium shadow-lg rounded text-[initial]" disabled={isLoggingIn}
            >
              { isLoggingIn ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Sign in"
              ) }
            </button>
          </form>

          <div>
            <p className="text-base-content/60 ">Don't have an account? {" "} 
              <Link to="/signup" className="link link-primary">Create account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage