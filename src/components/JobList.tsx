import JobItem from "./JobItem";
import { type JobItemProps } from "./JobItem";

export default function Joblist({ jobs }: { jobs: JobItemProps["job"][] }) {
  if (jobs.length === 0) {
    return <p>No jobs found!</p>;
  }
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map((job) => (
        <li key={job.id}>
          <JobItem job={job} />
        </li>
      ))}
    </ul>
  );
}
