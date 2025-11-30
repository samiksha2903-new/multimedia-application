import { useState } from "react";
import { User, ImagePlus, Mail, Lock, Loader2, EyeOff, Eye } from "lucide-react";
import AuthImagePattern from "../components/AuthImagePattern.jsx";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerSchema } from "../lib/schemaValidation.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

const SignUpPage = () => {

  const navigate = useNavigate();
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
  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = registerSchema.safeParse(formData);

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
      const formDataToSend = new FormData();
      for (const key in result.data) {
        formDataToSend.append(key, result.data[key]);
      }

      const isSuccess = await signup(formDataToSend);
      if(isSuccess) navigate("/login");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 w-full bg-background text-foreground">
      {/* Right Side - Image Pattern */}
      <div className="hidden lg:block h-full bg-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-3xl z-10" />
        <AuthImagePattern
          title="Join our community"
          subtitle="Start your streaming journey today."
        />
      </div>

      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-600/5 pointer-events-none" />
        <div className="w-full max-w-md space-y-8 glass-card p-8 rounded-2xl relative z-10">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-6">
              <div className="h-12 w-12 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Create Account</h1>
            <p className="text-muted-foreground">
              Get started with your free account
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="pl-10"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Username</label>
                <div className="relative group">
                  <User className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="pl-10"
                    placeholder="johndoe"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Email</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="pl-10 pr-10"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye className="h-5 w-5"/> : <EyeOff className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Avatar</label>
                <div className="relative group">
                  <ImagePlus className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    type="file"
                    name="avatar"
                    accept="image/*"
                    onChange={handleChange}
                    className="pl-10 py-2 h-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Cover Image</label>
                <div className="relative group">
                  <ImagePlus className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    type="file"
                    name="coverImage"
                    accept="image/*"
                    onChange={handleChange}
                    className="pl-10 py-2 h-10"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full mt-2 bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-opacity" disabled={isSigningUp}>
              {isSigningUp ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:text-primary/80 hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
