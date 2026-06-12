import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import style from "./signup.module.css";
import { InputField } from "../ui/InputField";
import { signupSchema, type SignupSchema } from "./signupSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldTextarea } from "../ui/FieldTextArea";

export default function SignUp() {
  const {
    register,
    formState: { errors },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
  });

  return (
    <div className={`${style.signupContaiiner}`}>
      <InputField
        label="First Name"
        type="text"
        placeholder="First Name"
        error={errors.firstName?.message}
        {...register("firstName")}
      />

      <InputField
        label="Last Name"
        type="text"
        placeholder="Last Name"
        error={errors.lastName?.message}
        {...register("lastName")}
      />

      <InputField
        label="Email"
        type="email"
        placeholder="Enter Email"
        error={errors.email?.message}
        {...register("email")}
      />

      <InputField
        label="City"
        type="text"
        placeholder="Enter City"
        error={errors.city?.message}
        {...register("city")}
      />

      <InputField
        label="State"
        type="text"
        placeholder="Enter State"
        error={errors.state?.message}
        {...register("state")}
      />

      <FieldTextarea
        label="Address"
        placeholder="EnterAddress"
        error={errors.address?.message}
        {...register("address")}
      />

      <InputField
        label="Age"
        type="number"
        placeholder="Enter Age"
        error={errors.age?.message}
        {...register("age")}
      />

      <Button>Register</Button>
    </div>
  );
}
