import { useForm, type SubmitHandler } from "react-hook-form";
interface Inputs {
  username: string;
  password: string;
}

export function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    // Just log right now
    console.log(data);
  };
  return (
    <form className="grid gap-2" onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="username">Username:</label>
      <input
        className="border border-gray-300 rounded-md p-2 bg-white text-dark"
        type="text"
        id="username"
        placeholder="Alice"
        {...register("username", { required: true })}
      />
      {errors.username && <p className="text-red-900">Username is required</p>}
      <label htmlFor="password">Password:</label>
      <input
        className="border border-gray-300 rounded-md p-2 bg-white text-dark"
        type="password"
        id="password"
        placeholder="Password"
        {...register("password", { required: true })}
      />
      {errors.password && <p className="text-red-900">Password is required</p>}
      <button
        type="submit"
        className="bg-gray-200 text-dark font-bold py-2 px-4 rounded-full hover:shadow-xl hover:outline-2"
      >
        Sign In
      </button>
    </form>
  );
}
