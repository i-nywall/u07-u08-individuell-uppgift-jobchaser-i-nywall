export interface JobItemProps {
  job: {
    id: number;
    company: string;
    logo: string;
    position: string;
    role: string;
    level: string;
    postedAt: string;
    contract: string;
    location: string;
    languages: string[];
    tools: string[];
  };
}

export default function JobItem({ job }: JobItemProps) {
  return (
    <article className="border border-gray-300 rounded-lg p-4 text-gray-600">
      <h3 className="text-xl font-bold text-gray-800">{job.company}</h3>
      <img
        src={job.logo}
        alt={job.company}
        className="w-16 h-16 rounded-full"
      />
      <p>{job.position}</p>
      <p>{job.role}</p>
      <p>{job.level}</p>
      <p>{job.postedAt}</p>
      <p>{job.contract}</p>
      <p>{job.location}</p>
      <p>{job.languages.join(", ")}</p>
      <p>{job.tools.join(", ")}</p>
    </article>
  );
}
