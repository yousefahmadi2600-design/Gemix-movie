import signupImg from "../assets/images/signup.webp";
import SignupItem from "../components/signup/SignupItem";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupItems } from "../constants/signupItems";
// type FormData = {
//   email: string;
//   password: string;
// };
const Signup = () => {
  const schema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(8).required(),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onFormClick = () => {};
  return (
    <main className="flex h-screen">
      <section
        className="flex-3 place-content-center place-items-center bg-cover"
        style={{ backgroundImage: `url(${signupImg})` }}
      >
        <div className="grid w-3/4 grid-cols-3 gap-3">
          {signupItems.map((item) => (
            <SignupItem title={item.title} icon={item.icon} />
          ))}
        </div>
      </section>
      <section className="bg-background flex-2 place-content-center place-items-center">
        <div className="w-7/10">
          <h1 className="text-4xl font-bold">Create your account</h1>
          <p className="pt-3 pb-4 font-semibold">
            Start tracking everything you watch.
          </p>
        </div>
        <form className="w-7/10" onSubmit={handleSubmit(onFormClick)}>
          <h2 className="py-2 text-sm font-semibold">Email :</h2>
          <input
            placeholder="you@example.com"
            className="mb-1 w-full rounded-lg bg-[#731221] p-3 pr-3 pl-10 text-white ring-0 outline-0"
            type="text"
            {...register("email")}
          />
          <p className="text-sm font-medium">{errors.email?.message}</p>
          <h2 className="pt-5 pb-2 text-sm font-semibold">Password :</h2>
          <input
            className="mb-1 w-full rounded-lg bg-[#731221] p-3 pr-3 pl-10 text-white ring-0 outline-0"
            type="password"
            placeholder="At least 8 characters"
            {...register("password")}
          />
          {!errors.password && (
            <p className="text-sm font-medium">
              &#10003; Use 8+ characters with a mix of letters and numbers
            </p>
          )}
          <p className="text-sm font-medium">{errors.password?.message}</p>
          <button
            type="submit"
            className="bg-primary hover:bg-primary/90 mt-10 w-full rounded-full border border-red-700 py-3 text-center text-white hover:cursor-pointer"
          >
            Sign up
          </button>
        </form>
      </section>
    </main>
  );
};

export default Signup;
