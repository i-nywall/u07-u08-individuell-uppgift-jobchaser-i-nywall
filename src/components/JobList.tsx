import JobItem from "./JobItem";
import { type JobItemProps } from "./JobItem";

export default function Joblist({ jobs }: { jobs: JobItemProps["job"][] }) {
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
