import { z } from "zod";

const passwordValidation = new RegExp(
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
);

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required" })
    .email({ message: "Please enter a valid email address" })
    .max(100, { message: "Email must be less than 100 characters" }),

  password: z
    .string()
    .min(1, { message: "Password is required." })
    .min(6, { message: "Password must be atleast 6 characters long." })
    .max(100, { message: "Password must be no more than 100 characters." })
    .regex(passwordValidation, { message: "Password is not strong enough." }),
});

const registerSchema = loginSchema.extend({
  fullName: z
    .string()
    .trim()
    .min(1, { message: "Full name is required." })
    .min(3, { message: "Full name must be at least 3 characters long." })
    .max(100, { message: "Full name must be no more than 100 characters." }),

  username: z
    .string()
    .trim()
    .min(1, { message: "Username is required." })
    .min(3, { message: "Username must be at least 3 chracters long." })
    .max(100, { message: "Username must be no more than 100 characters." }),

  avatar: z.any().refine((file) => file instanceof File && file.size > 0, {
    message: "Avatar is required",
  }),

  coverImage: z
    .any()
    .refine((file) => file instanceof File && file.size > 0, {
      message: "Cover image is required",
    })
    .optional(),
});

const resetPasswordSchema = z.object({
  newPassword: z
    .string()
    .trim()
    .min(1, { message: "Password is required." })
    .min(8, { message: "Password must be atleast 8 characters long." })
    .max(100, { message: "Password must be no more than 100 characters." })
    .regex(passwordValidation, { message: "Password is not strong enough." }),

  confirmPassword: z
    .string()
    .trim()
    .min(1, { message: "Password is required." })
    .min(8, { message: "Password must be atleast 8 characters long." })
    .max(100, { message: "Password must be no more than 100 characters." })
    .regex(passwordValidation, { message: "Password is not strong enough." }),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const forgotPasswordSchema = z.object({
  email: z
  .string()
  .trim()
  .min(1, { message: "Email is required" })
  .email({ message: "Please enter a valid email address" })
  .max(100, { message: "Email must be less than 100 characters" }),

})

export { loginSchema, registerSchema, resetPasswordSchema, forgotPasswordSchema };
