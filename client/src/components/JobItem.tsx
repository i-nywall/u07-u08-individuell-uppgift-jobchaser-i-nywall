import Badge from "@components/Badge";
import Tag from "@components/Tag";
import IconText from "@components/IconText";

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
    <article className="border rounded-lg p-4 grid gap-2 bg-neutral-100 border-gray-300 dark:bg-neutral-700 dark:border-neutral-600">
      <div className="grid grid-cols-[auto_1fr] gap-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-16 h-16 rounded-full"
        />
        <div>
          <p className="text-xl font-bold text-gray-800 dark:text-blue-200">
            {job.company}
          </p>
          <p>{job.postedAt}</p>
        </div>
      </div>
      <h3 className="text-3xl font-bold text-gray-800 dark:text-blue-200">
        {job.position}
      </h3>
      <div className="flex gap-4">
        <IconText icon="i-heroicons:calendar" text={job.contract} />
        <IconText icon="i-heroicons:map-pin" text={job.location} />
      </div>
      <div className="flex gap-2">
        <Badge text={job.role} />
        <Badge text={job.level} />
      </div>
      <p>Languages</p>
      <div className="flex gap-2">
        {job.languages.map((language) => (
          <Tag key={language} text={language} />
        ))}
      </div>
      {job.tools.length > 0 && (
        <>
          <p>Tools</p>
          <div className="flex gap-2">
            {job.tools.map((tool) => (
              <Tag key={tool} text={tool} />
            ))}
          </div>
        </>
      )}
    </article>
  );
}
