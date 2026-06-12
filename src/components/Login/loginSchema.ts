import z from "zod";

export const loginSchema = z.object({
  email: z.email("Email is not valid"),
  password: z
    .string()
    .min(8, "Password must have atleast 8 character")
    .max(20, "Password must have at most 20 character")
    .regex(/[A-Z]/, "Password must have atleast one uppercase")
    .regex(/[a-z]/, "Password must contain at least one lowercase")
    .regex(/[0-9]/, "Password must have atleast one digit")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character",
    ),
});

export type LoginSchema = z.infer<typeof loginSchema>;
