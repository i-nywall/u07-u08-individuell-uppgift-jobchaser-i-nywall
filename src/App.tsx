import { useEffect, useState } from "react";
import JobList from "./components/JobList";

export default function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("./jobs.json")
      .then((response) => response.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <>
      <h1 className="text-3xl font-bold">Jobchaser</h1>
      <main className="p-8 grid content-center">
        {jobs.length === 0 ? (
          // Hmm maybe this should actually be in the jobblist component?
          // search disapears right now
          <p>Loading...</p>
        ) : (
          <JobList jobs={jobs} />
        )}
      </main>
    </>
  );
}
