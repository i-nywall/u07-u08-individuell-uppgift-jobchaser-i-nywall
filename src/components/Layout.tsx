import { useQuery } from "@tanstack/react-query";
import JobList from "./JobList";
import SkeletonCards from "./SkeletonCards";
import { fetchJobs } from "../lib/jobApi";

const loadDelay = 1000;

export default function Layout() {
  const { data, status } = useQuery({
    queryKey: ["jobs"],
    queryFn: () => fetchJobs(loadDelay),
  });
  return (
    <>
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <main className="p-8 grid content-center">
        {status === "pending" ? (
          // Hmm maybe this should actually be in the jobblist component?
          // search disapears right now
          <SkeletonCards count={6} />
        ) : (
          <JobList jobs={data} />
        )}
      </main>
    </>
  );
}
