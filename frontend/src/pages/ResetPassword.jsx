import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { resetPasswordSchema } from "../lib/schemaValidation";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { Loader2 } from "lucide-react";

const ResetPassword = () => {
   const navigate = useNavigate();
   const { token } = useParams();
  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { resetPassword, isResettingPassword } = useAuthStore();
 // need to make state for errors
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = resetPasswordSchema.safeParse(formData);
    if(!result.success) {
      const fieldErrors = result.error.format();
      console.log("field errors: ", fieldErrors);
      if(fieldErrors.newPassword) toast.error(fieldErrors.newPassword?._errors[0]);
      if(fieldErrors.confirmPassword) toast.error(fieldErrors.confirmPassword?._errors[0]);
    } else {
      const confirmPassword = result.data.confirmPassword;
      const isSuccess = await resetPassword(token, {confirmPassword});
      if(isSuccess) navigate("/login");
    }
  }

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-5xl h-auto p-6 grid grid-cols-2">
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 h-auto shadow-2xl bg-gradient-to-r from-cyan-500/6 to-blue-500/5 px-6 py-10">
          <h2 className="!text-cyan-500 text-center">Reset Password</h2>

          <div className="w-full">
            <label className="font-normal text-[1.02rem]">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                <Lock className="size-4.5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="newPassword"
                className="border-1 border-gray-600 rounded-1 h-9.5 w-full pl-10 text-[initial]"
                placeholder="••••••••"
                value={formData.newPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="absolute right-0 inset-y-0 pr-3"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <Eye className="size-4.5" />
                ) : (
                  <EyeOff className="size-4.5" />
                )}
              </button>
            </div>
          </div>

          <div className="w-full">
            <label className="text-normal text-[1.02rem]">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                <Lock className="size-4.5" />
              </div>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                className="border-1 border-gray-600 rounded-1 h-9.5 w-full pl-10 text-[initial]"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="absolute right-0 inset-y-0 pr-3"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <Eye className="size-4.5" />
                ) : (
                  <EyeOff className="size-4.5" />
                )}
              </button>
            </div>
          </div>

          <button
          type="submit"
          className="w-full bg-cyan-500/80 hover:bg-cyan-600 p-2 text-center shadow-lg rounded text-[initial] transition-all ease-in-out duration-300 hover:scale-105"
        >
          {
              isResettingPassword ? (
                <Loader2 className="size-5 animate-spin"/>
              ) : "Reset"
            }
        </button>
        </form>
        <div className="shadow-2xl h-auto w-full p-4">
          <h3 className="!text-cyan-500">Reset Password Guidelines</h3>
          <p className="text-base-content/60">Follow these tips to reset your password without any errors.</p>
          <ul className="list-disc leading-7">
            <li>At least 8 characters long.</li>
            <li>Includes at least one uppercase letter.</li>
            <li>Includes at least one lowercase letter.</li>
            <li>Includes at least one digit.</li>
            <li>Includes at least one special character (e.g., @, $, !).</li>
            <li>Example: <span className="text-cyan-500">Secure@123</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

// Reset Password Guidelines
// Follow these tips to reset your password without any errors.

// 🔒
// New Password
// At least 8 characters long.
// Includes at least one uppercase letter.
// Includes at least one lowercase letter.
// Includes at least one digit.
// Includes at least one special character (e.g., @, $, !).
// Example: Secure@123
