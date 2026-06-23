import z from "zod";

export const signupSchema = z
  .object({
    firstName: z
      .string()
      .min(3, "First name must have atleast 3 character")
      .max(25, "First name must have atmost 25 character"),
    lastName: z
      .string()
      .min(3, "Last name must have atleast 3 character")
      .max(25, "Last name must have atmost 25 character"),
    email: z.email("email is not valid"),
    city: z
      .string()
      .min(3, "City must have al least 3 character")
      .max(50, "city must have atmost 50 character"),
    state: z
      .string()
      .min(3, "State must have at least 3 character")
      .max(50, "state must have atmost 50 character"),
    address: z
      .string()
      .min(10, "Address must have atleast 10 character")
      .max(100, "Address must have atmost 200 character"),
    age: z
      .number({ error: "Age is required" })
      .min(1, "Age must be more than 0")
      .max(120, "Age must be less than 120 years")
      .optional(),
    gender: z.enum(["male", "female", "other"]),
    contactNumber: z
      .string()
      .regex(
        /^[6-9]{1}\d{9}$/,
        "Contact number must be a valid 10-digit Indian mobile number",
      ),
    DOB: z.date().max(new Date(), { message: "DOB can not be future date" }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(20, "Password must be at most 20 character")
      .regex(/[A-Z]/, "Password must contain atleast one uppercase")
      .regex(/[a-z]/, "Password must contain at least one lowercase")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(20, "Password must be at most 20 character")
      .regex(/[A-Z]/, "Password must contain atleast one uppercase")
      .regex(/[a-z]/, "Password must contain at least one lowercase")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),
    acceptTerms: z
      .boolean("You must accept the terms and condition")
      .refine((data) => data === true, {
        message: "You must accept the terms and condition",
      }),
  })
  .refine(
    (data) => {
      console.log(data.password);
      console.log(data.confirmPassword);
      return data.password === data.confirmPassword;
    },
    {
      message: "Password does not match with Confirm Password",
      path: ["confirmPassword"],
    },
  );

export type SignupSchema = z.infer<typeof signupSchema>;
