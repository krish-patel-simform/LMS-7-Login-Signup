import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import style from "./signup.module.css";
import { InputField } from "../ui/InputField";
import { signupSchema, type SignupSchema } from "./signupSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldTextarea } from "../ui/FieldTextArea";
import { SelectField, type Option } from "../ui/SelectField";
import { CheckboxField } from "../ui/CheckboxField";
import { DOBPicker } from "../ui/DOBPicker";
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
    handleSubmit,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
  });

  function onSubmit(data: SignupSchema) {
    console.log(data);
    //store in the localstorage
    reset();
  }

  function onError(data) {
    console.log(watch("DOB"));
    console.log(watch("gender"));
    console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onError)}
      className={`${style.signupContaiiner}`}
    >
      <h1>User Registration</h1>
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
        {...register("age", { valueAsNumber: true })}
      />

      <SelectField
        control={control}
        name={"gender"}
        label="Gender"
        placeholder="Select your gender"
        error={errors.gender?.message}
        options={GENDER_OPTIONS}
      />

      <InputField
        label="Contact Number"
        placeholder="Enter Contact Number"
        type="text"
        error={errors.contactNumber?.message}
        {...register("contactNumber")}
      />

      <DOBPicker control={control} name={"DOB"} error={errors.DOB?.message} />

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
        {...register("confirmPassword")}
      />

      <CheckboxField label="I acknowledge that I have reviewed and agree to follow the company policy." />

      <Button>Register</Button>
    </form>
  );
}
