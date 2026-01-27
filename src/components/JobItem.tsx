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
    <div>
      <h2 className="text-xl font-bold">{job.company}</h2>
    </div>
  );
}
