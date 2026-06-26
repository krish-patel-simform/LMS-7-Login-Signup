import style from "./login.module.css";
import { InputField } from "../ui/InputField";
import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import { loginSchema, type LoginSchema } from "./loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { Button } from "../ui/button";
import { fetchUser, setActiveUser } from "@/utils/utils";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const navigate = useNavigate();

  const onSubmit: SubmitHandler<LoginSchema> = (data) => {
    console.log(data);

    const user = fetchUser(data.email, data.password);

    if (!user) {
      alert("No user exist with this email or password");
      return;
    }

    setActiveUser(user.id);
    navigate("/", { replace: true });
  };

  const onError: SubmitErrorHandler<LoginSchema> = (error) => {
    console.log(error);
  };

  return (
    <div className={`${style.loginContainer}`}>
      <h1 className={`${style.loginHeader}`}>Login</h1>

      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className={`${style.loginForm}`}
      >
        <InputField
          label="Email"
          type="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          required={true}
          {...register("email")}
        />

        <InputField
          type="password"
          label="Password"
          placeholder="Enter your password"
          error={errors.password?.message}
          required={true}
          {...register("password")}
        />

        <Link to="/signup" replace>
          Not a member? signup here
        </Link>

        <Button>Login</Button>
      </form>
    </div>
  );
}
