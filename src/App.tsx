import JobList from "./components/JobList";
import { jobs } from "./assets/data.ts";

export default function App() {
  return (
    <>
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <main className="p-8 grid content-center">
        <JobList jobs={jobs} />
      </main>
    </>
  );
}
