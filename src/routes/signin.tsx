import { createFileRoute } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";

export const Route = createFileRoute("/signin")({
  component: RouteComponent,
});

interface Inputs {
  username: string;
  password: string;
}

function RouteComponent() {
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
    <main className="grid place-content-center">
      <div className="from-blue-500 to-blue-700 bg-linear-to-tr w-md text-white shadow-2xl rounded-md p-8">
        <h2 className="text-2xl font-bold mb-4">Sign In</h2>
        <form className="grid gap-2" onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="username">Username:</label>
          <input
            className="border border-gray-300 rounded-md p-2 bg-white text-dark"
            type="text"
            id="username"
            placeholder="Alice"
            {...register("username", {required:true})}
          />
          <label htmlFor="password">Password:</label>
          <input
            className="border border-gray-300 rounded-md p-2 bg-white text-dark"
            type="password"
            id="password"
            placeholder="Password"
            {...register("password", {required:true})}
          />
          <button
            type="submit"
            className="bg-gray-200 text-dark font-bold py-2 px-4 rounded-full hover:shadow-xl hover:outline-2"
          >
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
}
