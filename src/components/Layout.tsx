import { useQuery } from "@tanstack/react-query";
import JobList from "./JobList";

export default function Layout() {
  const { data, status } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const response = await fetch("./jobs.json");
      if (!response.ok) {
        throw new Error("Failed to fetch jobs");
      }
      return response.json();
    },
    placeholderData: [],
  });
  return (
    <>
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <main className="p-8 grid content-center">
        {status === "pending" ? (
          // Hmm maybe this should actually be in the jobblist component?
          // search disapears right now
          <p>Loading...</p>
        ) : (
          <JobList jobs={data} />
        )}
      </main>
    </>
  );
}
