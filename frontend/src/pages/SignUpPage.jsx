import React, { useState } from "react";
import { User, ImagePlus, Mail, Lock, Loader2, EyeOff, Eye } from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern.jsx";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { registerSchema } from "../lib/schemaValidation.js";
import { useAuthStore } from "../store/useAuthStore.js";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    avatar: null,
    coverImage: null,
  });

  const { signup, isSigningUp } = useAuthStore();

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;

    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files && files.length > 0 ? files[0] : null,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const result = registerSchema.safeParse(formData);
    console.log("login schema result", result);

    if (!result.success) {
      const fieldErrors = result.error.format();
      const handleErrors = {
        fullName: fieldErrors.fullName?._errors[0],
        username: fieldErrors.username?._errors[0],
        email: fieldErrors.email?._errors[0],
        password: fieldErrors.password?._errors[0],
        avatar: fieldErrors.avatar?._errors[0],
        coverImage: fieldErrors.coverImage?._errors[0],
      };

      Object.entries(handleErrors).forEach(([field, message]) => {
        if (message) {
          toast.error(message);
        }
      });
    } else {
      console.log("signup data: -> ", result.data);
      const formDataToSend = new FormData();
      for (const key in result.data) {
        formDataToSend.append(key, result.data[key]);
      }

      signup(formDataToSend);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 w-full">
      {/* Right Side */}

      <AuthImagePattern
        title="Join our community"
        subtitle="Be heard, be seen — join now to start tweeting and streaming."
      />
      <div className="max-w-xl space-y-8 sm:ml-24">
        {/* Left Side */}
        <div className="flex flex-col justify-center items-center p-3 sm:px-12 w-full gap-2">
          <div className="flex flex-col items-center w-full text-center gap-2">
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
              <h4>Create Account</h4>
              <p className="text-base-content/60 text-base">
                Get started with your free account
              </p>
            </div>
          </div>
          <form
            className="space-y-5 text-base-content/60"
            onSubmit={handleSubmit}
          >
            <div className="w-full">
              <label className="font-semibold  text-[1.03rem]">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                  <User className="size-4.5 " />
                </div>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="border-1 border-gray-600 rounded-1 h-9.5 pl-10 w-full text-[initial]"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="w-full">
              <label className="font-semibold  text-[1.03rem]">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                  <User className="size-4.5 " />
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="border-1 border-gray-600 rounded-1 h-9.5 pl-10 w-full text-[initial]"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="w-full">
              <label className="font-semibold  text-[1.03rem]">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                  <Mail className="size-4.5 " />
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
              <label className="font-semibold  text-[1.03rem]">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                  <Lock className="size-4.5 " />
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

            <div className="sm:flex justify-between gap-3">
              <div className="sm:flex-1 mb-3">
                <label className="font-semibold  text-[1.03rem]">Avatar</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                    <ImagePlus className="size-4.5 " />
                  </div>
                  <input
                    type="file"
                    name="avatar"
                    accept="image/*"
                    onChange={handleChange}
                    className="border-1 border-gray-600 rounded-1 h-9.5 pl-10 w-full  py-2 px-1.5"
                  />
                </div>
              </div>

              <div className="flex-1">
                <label className="font-semibold  text-[1.03rem]">
                  Cover Image
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                    <ImagePlus className="size-4.5 " />
                  </div>
                  <input
                    type="file"
                    name="coverImage"
                    accept="image/*"
                    onChange={handleChange}
                    className="border-1 border-gray-600 rounded-1 h-9.5 pl-10 w-full  py-2 px-1.5"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500/80 p-2 font-medium shadow-lg rounded text-[initial]"
              disabled={isSigningUp}
            >
              {isSigningUp ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div>
            <p className="text-base-content/60">
              Already have an account?{" "}
              <Link to="/login" className="link link-primary">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
