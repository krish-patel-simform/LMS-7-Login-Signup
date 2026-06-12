import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import style from "./signup.module.css";
import { InputField } from "../ui/InputField";
import { signupSchema, type SignupSchema } from "./signupSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldTextarea } from "../ui/FieldTextArea";
import { SelectField, type Option } from "../ui/SelectField";
import { CheckboxField } from "../ui/CheckboxField";
// import { DOBPicker } from "../ui/DOBPicker";

const GENDER_OPTIONS: Option[] = [
  {
    value: "male",
    label: "Male",
  },
  {
    value: "female",
    label: "Female",
  },
  {
    value: "other",
    label: "Other",
  },
];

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

      <SelectField
        label="Gender"
        placeholder="Select your gender"
        options={GENDER_OPTIONS}
      />

      <InputField
        label="Contact Number"
        placeholder="Enter Contact Number"
        type="number"
        error={errors.contactNumber?.message}
      />

      {/* <DOBPicker {...register("DOB")} /> */}

      <InputField
        label="Password"
        placeholder="Enter Password"
        type="password"
        error={errors.password?.message}
        {...register("password")}
      />

      <InputField
        label="Confirm Password"
        placeholder="Enter Passward Again"
        type="text"
        error={errors.confirmPassword?.message}
      />

      <CheckboxField label="I acknowledge that I have reviewed and agree to follow the company policy." />

      <Button>Register</Button>
    </div>
  );
}
