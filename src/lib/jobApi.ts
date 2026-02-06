import { type JobItemProps } from "../components/JobItem";
export const fetchJobs = async (delay = 0) => {
  // Simulate loading delay
  await new Promise((resolve) => setTimeout(resolve, delay));
  const response = await fetch("./jobs.json");
  if (!response.ok) {
    throw new Error(`Failed to fetch jobs: ${response.status}`);
  }
  return response.json() as Promise<JobItemProps["job"][]>;
};
