import { z } from "zod";

// Django's PasswordValidators enforce: min length 8, not all-numeric, not "too similar" to user attributes.
const passwordSchema = z
  .string({ message: "Password is required." })
  .min(8, "Password must be at least 8 characters.")
  .regex(/[a-zA-Z]/, "Password must contain at least one letter.")
  .regex(/[0-9]/, "Password must contain at least one number.");

export const loginSchema = z.object({
  email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
  password: passwordSchema,
});

// Matches django-phonenumber-field's E.164 storage format, e.g. +919876543210.
const phoneNumberSchema = z
  .string({ message: "Phone number is required." })
  .regex(/^\+[1-9]\d{1,14}$/, "Enter a valid phone number in international format (e.g. +919876543210).");

export const registerSchema = z.object({
  full_name: z.string().min(1, "Full name is required."),
  email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
  phone_number: phoneNumberSchema,
});

export const setPasswordSchema = z
  .object({
    uid: z.string().min(1, "UID is required."),
    token: z.string().min(1, "Token is required."),
    password: passwordSchema,
    password_confirm: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.password_confirm, {
    message: "Passwords do not match.",
    path: ["password_confirm"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type SetPasswordFormValues = z.infer<typeof setPasswordSchema>;