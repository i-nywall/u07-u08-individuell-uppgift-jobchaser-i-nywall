import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import JobList from "../components/JobList";
import SkeletonCards from "../components/SkeletonCards";
import { fetchJobs } from "../lib/jobApi";
import Search from "../components/Search";
export const Route = createFileRoute("/")({
  component: Index,
});

const loadDelay = 1000;

// Might rename this component or move the logic to a separate component
export default function Index() {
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
    <main className="p-8 grid content-center gap-4">
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      {content}
    </main>
  );
}
