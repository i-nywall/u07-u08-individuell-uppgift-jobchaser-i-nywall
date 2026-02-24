import { query } from "../lib/db";
import { Router, Request, Response } from "express";

interface Job {
  id: number;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

const jobRouter = Router();

// Get All Jobs
jobRouter.get("/", async (req: Request, res: Response) => {
  try {
    const rows = await query<Job>("select * from jobs");
    console.log(rows);
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get Job by ID
jobRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const rows = await query<Job>("select * from jobs where id = $1", [
      req.params.id,
    ]);
    const row = rows[0];
    console.log(row);
    res.status(200).json(row);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Create a Job
jobRouter.post("/", async (req: Request, res: Response) => {
  const { title } = req.body;
  try {
    const rows = await query<Job>(
      "insert into jobs (title) values ($1) returning *",
      [title],
    );
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update a Job
jobRouter.put("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;
  try {
    const rows = await query<Job>(
      "update jobs set title=$1 where id = $2 returning *",
      [title, id],
    );
    console.log(`Updated ${id} with ${title}`);
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// DELETE
jobRouter.delete("/:id", async (req: Request, res: Response) => {
  // Logik för operation till vår postgresdatabas
  const { id } = req.params;
  try {
    const rows = await query<Job>("DELETE from jobs where id = $1", [id]);
    res.status(204).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default jobRouter;
