import signupImg from "../assets/images/signup.webp";
import LoginItem from "../components/signup/LoginItem";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupItems } from "../constants/signupItems";
import { Lock, Mail } from "lucide-react";
import type { LoginFormData } from "../types";
import useAuth from "../hooks/useAuth";
import useScrollTop from "../hooks/useScrollTop";

const Login = () => {
  useScrollTop();
  const { handleLogin, isPending } = useAuth();
  const schema = yup.object({
    username: yup.string().required(),
    password: yup.string().min(8).required(),
  });
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const onFormClick = (data: LoginFormData): void => {
    handleLogin(data);
  };
  return (
    <main className="flex h-screen">
      <section
        className="flex flex-3 items-center justify-center bg-cover"
        style={{ backgroundImage: `url(${signupImg})` }}
      >
        <div className="grid w-3/4 grid-cols-3 gap-3">
          {signupItems.map((item) => (
            <LoginItem key={item.title} title={item.title} icon={item.icon} />
          ))}
        </div>
      </section>
      <section className="bg-background flex flex-2 flex-col items-center justify-center">
        <div className="w-7/10">
          <h1 className="text-4xl font-bold">Create your account</h1>
          <p className="pt-3 pb-4 font-semibold">
            Start tracking everything you watch.
          </p>
        </div>
        <form className="relative w-7/10" onSubmit={handleSubmit(onFormClick)}>
          <h2 className="py-2 text-sm font-semibold">Username :</h2>
          <input
            placeholder="example: Ali Mohammadi"
            className="bg-muted-primary mb-1 w-full rounded-lg p-3 pr-3 pl-10 text-white ring-0 outline-0"
            type="text"
            {...register("username")}
          />
          <i className="absolute top-12.5 left-3">
            <Mail className="size-5 stroke-gray-400" />
          </i>
          <p className="text-sm font-medium">{errors.username?.message}</p>
          <h2 className="pt-5 pb-2 text-sm font-semibold">Password :</h2>
          <input
            className="bg-muted-primary mb-1 w-full rounded-lg p-3 pr-3 pl-10 text-white ring-0 outline-0"
            type="password"
            placeholder="At least 8 characters"
            {...register("password")}
          />
          <i
            className={`${errors.username ? "top-42" : "top-37.5"} absolute left-3.5`}
          >
            <Lock className="size-5 stroke-gray-400" />
          </i>
          {!errors.password && (
            <p className="text-sm font-medium">
              &#10003; Use 8+ characters with a mix of letters and numbers
            </p>
          )}
          <p className="text-sm font-medium">{errors.password?.message}</p>
          <button
            disabled={isPending}
            type="submit"
            className="bg-primary hover:bg-primary/90 mt-10 w-full rounded-full border border-red-700 py-3 text-center text-white hover:cursor-pointer"
          >
            {isPending ? "Logging in..." : "Sign up"}
          </button>
          <button
            type="button"
            onClick={() => {
              setValue("password", "12345678");
              setValue("username", "YousefAhmadi");
            }}
            className="bg-primary hover:bg-primary/90 mt-8 w-full rounded-full border border-red-700 py-3 text-center text-white hover:cursor-pointer"
          >
            Auto Fill
          </button>
          <p className="py-4 text-center font-medium">
            Attention: The TMDB API does not support user registration.
            Therefore, we use a pre-created account to sign in and explore
            GEMIX.
          </p>
        </form>
      </section>
    </main>
  );
};

export default Login;
