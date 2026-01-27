import JobItem from "./components/JobItem";
import { jobs } from "./assets/data.ts";

export default function App() {
  return (
    <>
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <JobItem job={jobs[0]} />
    </>
  );
}
