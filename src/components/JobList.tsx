import JobItem from "./JobItem";
import { type JobItemProps } from "./JobItem";

export default function Joblist({ jobs }: { jobs: JobItemProps["job"][] }) {
  if (jobs.length === 0) {
    return <p>No jobs found!</p>;
  }
  return (
    <ul>
      {jobs.map((job) => (
        <li>
          <JobItem job={job} key={job.id} />
        </li>
      ))}
    </ul>
  );
}
