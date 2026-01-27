import Badge from "./Badge";
import Tag from "./Tag";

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
    <article className="border border-gray-300 rounded-lg p-4 text-gray-600 grid gap-2">
      <div className="grid grid-cols-[auto_1fr] gap-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-16 h-16 rounded-full"
        />
        <div>
          <p className="text-xl font-bold text-gray-800">{job.company}</p>
          <p>{job.postedAt}</p>
        </div>
      </div>
      <h3 className="text-3xl font-bold text-gray-800">{job.position}</h3>
      <div className="flex gap-4">
        <div className="flex gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
            />
          </svg>
          <span>{job.contract}</span>
        </div>
        <div className="flex gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
          <span>{job.location}</span>
        </div>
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
