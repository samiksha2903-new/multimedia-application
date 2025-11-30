import { Mail } from "lucide-react";
import { useState } from "react";
import { forgotPasswordSchema } from "../lib/schemaValidation.js";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore.js";
import { Loader2} from "lucide-react";

const ForgotPasswordPage = () => {
  const [formData, setFormData] = useState({
    email: "",
  });
  const [emailSent, setEmailSent] = useState(false);

  const { forgotPassword, isEmailSent } = useAuthStore();

  const handleChange = (e) => {
    setFormData({
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = forgotPasswordSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.format();
      if (fieldErrors.email) toast.error(fieldErrors.email?._errors[0]);
    } else {
      const isSuccess = await forgotPassword(result.data);

      setEmailSent(true);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center w-screen">
      {!emailSent ? (
        <form onSubmit={handleSubmit} className="h-auto w-md shadow-2xl bg-gradient-to-r from-cyan-500/4 to-blue-500/3 p-6 flex flex-col items-center gap-8 rounded-lg">
          <h2 className="!text-cyan-500/85">Forgot Password?</h2>

          <div className="w-full">
            <label className="font-normal text-[1.03rem]">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 top-2.5 pl-3">
                <Mail className="size-4.5" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                className="border-1 border-gray-600 rounded-1 h-9.5 pl-10 w-full text-[initial]"
                placeholder="johndoe@email.com"
                onChange={(e) => handleChange(e)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500/80 hover:bg-cyan-600 p-2 text-center shadow-lg rounded text-[initial] transition-all ease-in-out duration-300 hover:scale-105"
          >
            {
              isEmailSent ? (
                <Loader2 className="size-5 animate-spin"/>
              ) : "Send Reset Link"
            }
          </button>
        </form>
      ) : (
        <div className="h-auto w-md shadow-2xl p-3 flex flex-col items-center gap-3 rounded-xl bg-white/3">
          <h3>Email Sent</h3>
          <p className="text-base-content/80 text-center">
            A password reset link has been sent to your email. Please check your
            inbox and follow the instructions to reset your password.
          </p>
        </div>
      )}
    </div>
  );
};

export default ForgotPasswordPage;
