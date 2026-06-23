import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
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

import { Link, useBlocker, useNavigate } from "react-router";
import { storedNewUser } from "@/utils/utils";
import { useEffect } from "react";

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
    control,
    reset,
    watch,
    trigger,
    formState: { errors, isValid, isDirty },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      city: "",
      state: "",
      address: "",
      contactNumber: "",
      gender: "male",
      age: 0,
      DOB: undefined,
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const navigate = useNavigate();

  const onSubmit: SubmitHandler<SignupSchema> = (data) => {
    console.log("data is received");
    console.log(data);

    storedNewUser(data);
    reset();
    navigate("/login", { replace: true });
  };

  const onError: SubmitErrorHandler<SignupSchema> = (error) => {
    console.log(watch("acceptTerms"));
    console.log(error);
  };

  const blocker = useBlocker(isDirty);

  useEffect(() => {
    function showAlert(e: BeforeUnloadEvent) {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "You have unsaved changes. Leave?";
      }
    }

    window.addEventListener("beforeunload", showAlert);

    if (blocker.state === "blocked") {
      const leave = window.confirm("You have unsaved changes. Leave?");

      if (leave) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }

    return () => {
      window.removeEventListener("beforeunload", showAlert);
    };
  }, [blocker, isDirty]);

  const password = watch("password");
  useEffect(() => {
    if (password) trigger("confirmPassword");
  }, [password, trigger]);

  return (
    <div className={`${style.signupContaiiner}`}>
      <h1 className={`${style.signupHeader}`}>User Registration</h1>
      <form
        className={`${style.signupForm}`}
        onSubmit={handleSubmit(onSubmit, onError)}
      >
        <div className={`${style.signupSection}`}>
          <InputField
            label="First Name"
            type="text"
            placeholder="First Name"
            error={errors.firstName?.message}
            {...register("firstName")}
            required={true}
          />

          <InputField
            label="Last Name"
            type="text"
            placeholder="Last Name"
            error={errors.lastName?.message}
            {...register("lastName")}
            required={true}
          />
        </div>

        <InputField
          label="Email"
          type="email"
          placeholder="Enter Email"
          error={errors.email?.message}
          {...register("email")}
          required={true}
        />

        <div className={`${style.signupSection}`}>
          <InputField
            label="City"
            type="text"
            placeholder="Enter City"
            error={errors.city?.message}
            {...register("city")}
            required={true}
          />

          <InputField
            label="State"
            type="text"
            placeholder="Enter State"
            error={errors.state?.message}
            {...register("state")}
            required={true}
          />
        </div>

        <FieldTextarea
          label="Address"
          placeholder="EnterAddress"
          error={errors.address?.message}
          required={true}
          {...register("address")}
        />
        <div className={`${style.signupSection}`}>
          <InputField
            label="Contact Number"
            placeholder="Enter Contact Number"
            type="text"
            error={errors.contactNumber?.message}
            required={true}
            {...register("contactNumber")}
          />
          <SelectField
            control={control}
            name={"gender"}
            label="Gender"
            placeholder="Select your gender"
            error={errors.gender?.message}
            options={GENDER_OPTIONS}
          />
        </div>

        <div className={`${style.signupSection}`}>
          <InputField
            label="Age"
            type="number"
            placeholder="Enter Age"
            error={errors.age?.message}
            {...register("age", { valueAsNumber: true })}
            required={true}
          />
          <DOBPicker
            control={control}
            name={"DOB"}
            error={errors.DOB?.message}
          />
        </div>

        <InputField
          label="Password"
          placeholder="Enter Password"
          type="password"
          error={errors.password?.message}
          {...register("password")}
          required={true}
        />

        <InputField
          label="Confirm Password"
          placeholder="Enter Passward Again"
          type="text"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
          required={true}
        />

        <CheckboxField
          control={control}
          name="acceptTerms"
          label="I acknowledge that I have reviewed and agree to follow the company policy."
          error={errors.acceptTerms?.message}
        />

        <Link className={`${style.signupLink}`} to={"/login"} replace>
          Already a member login here
        </Link>

        <Button disabled={!isValid}>Register</Button>
      </form>
    </div>
  );
}
