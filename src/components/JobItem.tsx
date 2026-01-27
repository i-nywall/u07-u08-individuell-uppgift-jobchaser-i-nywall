export default function JobItem({ job }: { job: { company: string } }) {
  return (
    <li>
      <h2 className="text-xl font-bold">{job.company}</h2>
    </li>
  );
}
