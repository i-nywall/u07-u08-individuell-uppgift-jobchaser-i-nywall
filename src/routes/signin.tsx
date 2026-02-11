import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/signin")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="grid place-content-center">
      <div className="from-blue-500 to-blue-700 bg-linear-to-tr w-md text-white shadow-2xl rounded-md p-8">
        <h2 className="text-2xl font-bold mb-4">Sign In</h2>
        <form className="grid gap-2">
          <label htmlFor="username">Username:</label>
          <input
            className="border border-gray-300 rounded-md p-2 bg-white text-dark"
            type="text"
            name="username"
            id="username"
            placeholder="Alice"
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
