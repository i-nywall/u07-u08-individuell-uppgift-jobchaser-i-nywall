import { useAuth } from "@context/AuthContext";
import { useMutation } from "@tanstack/react-query";
import { useForm, type SubmitHandler } from "react-hook-form";
interface Inputs {
  username: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

async function registerFunction(data: Inputs) {
  const response = await fetch("http://localhost:3000/api/v1/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const auth = useAuth();
  const mutation = useMutation({
    mutationFn: registerFunction,
    onSuccess: (response) => {
      const { token } = response.data;
      if (typeof token === "string") {
        auth.setToken(token);
      }
    },
    // TODO: handle errors
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    mutation.mutate(data);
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
      <label htmlFor="email">Email:</label>
      <input
        className="border border-gray-300 rounded-md p-2 bg-white text-dark"
        type="email"
        id="email"
        placeholder="alice@example.com"
        {...register("email", { required: true })}
      />
      {errors.email && <p className="text-red-900">Email is required</p>}
      <label htmlFor="password">Password:</label>
      <input
        className="border border-gray-300 rounded-md p-2 bg-white text-dark"
        type="password"
        id="password"
        placeholder="Password"
        {...register("password", { required: true })}
      />
      {errors.password && <p className="text-red-900">Password is required</p>}
      <label htmlFor="passwordConfirmation">Password Confirmation:</label>
      <input
        className="border border-gray-300 rounded-md p-2 bg-white text-dark"
        type="password"
        id="passwordConfirmation"
        placeholder="Confirm Password"
        {...register("passwordConfirmation", { required: true })}
      />
      {errors.passwordConfirmation && (
        <p className="text-red-900">Password Confirmation is required</p>
      )}
      <button
        type="submit"
        className="bg-gray-200 text-dark font-bold py-2 px-4 rounded-full hover:shadow-xl hover:outline-2"
      >
        Sign In
      </button>
    </form>
  );
}
