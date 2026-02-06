import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import JobList from "./JobList";
import SkeletonCards from "./SkeletonCards";
import { fetchJobs } from "../lib/jobApi";
import Search from "./Search";

const loadDelay = 1000;

// Might rename this component or move the logic to a separate component
export default function Layout() {
  const { data: jobs, status } = useQuery({
    queryKey: ["jobs"],
    queryFn: () => fetchJobs(loadDelay),
  });
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs =
    jobs?.filter(
      (job) =>
        job.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()),
    ) ?? [];

  const contentObject = {
    pending: <SkeletonCards count={6} />,
    success: <JobList jobs={filteredJobs} />,
    // TODO: make error more user friendly
    error: <p>Error fetching jobs</p>,
  };
  const content = contentObject[status];

  return (
    <>
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <main className="p-8 grid content-center gap-4">
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        {content}
      </main>
    </>
  );
}
