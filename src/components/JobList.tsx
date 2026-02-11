import JobItem from "@components/JobItem";
import { type JobItemProps } from "@components/JobItem";

export default function Joblist({ jobs }: { jobs: JobItemProps["job"][] }) {
  return (
    <div className="grid gap-4">
      {jobs.length == 0 ? (
        <p>No jobs found!</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <li key={job.id}>
              <JobItem job={job} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
