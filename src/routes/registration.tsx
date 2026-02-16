import { RegistrationForm } from "@components/RegistrationForm";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/registration")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="grid place-content-center">
      <div className="from-blue-500 to-blue-700 bg-linear-to-tr w-md text-white shadow-2xl rounded-md p-8">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <RegistrationForm></RegistrationForm>
      </div>
    </main>
  );
}
