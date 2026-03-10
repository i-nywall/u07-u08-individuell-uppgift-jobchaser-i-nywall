import { Router, Request, Response } from "express";
import db from "../db/db";
import { jobs } from "../db/schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import z from "zod";
import { sendError, sendStatus } from "../lib/utils";
import { DrizzleQueryError, eq } from "drizzle-orm";
import { authenticate, AuthRequest } from "../middleware/auth";

const jobsInsertSchema = createInsertSchema(jobs).pick({ title: true });
const jobsSelectSchema = createSelectSchema(jobs);
const jobsArraySchema = z.array(jobsSelectSchema);
const jobRouter = Router();

// Get All Jobs
jobRouter.get("/", async (req, res) => {
  try {
    const result = await db.select().from(jobs);
    const parsedData = jobsArraySchema.parse(result);
    return sendStatus(res, 200, { items: parsedData });
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

// Get Job by ID
jobRouter.get("/:id", async (req, res) => {
  try {
    const result = await db
      .select()
      .from(jobs)
      .where(eq(jobs.id, Number(req.params.id)))
      .limit(1);
    const parsedData = jobsSelectSchema.parse(result[0]);
    return sendStatus(res, 200, parsedData);
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

// Create a Job
jobRouter.post("/", authenticate, async (req: AuthRequest, res) => {
  try {
    if (typeof req.userID === "undefined") {
      throw new Error("not authenticated");
    }
    const validatedData = jobsInsertSchema.parse(req.body);
    const result = await db
      .insert(jobs)
      .values({ ...validatedData, user_id: req.userID })
      .returning();
    return res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      if (error instanceof DrizzleQueryError) {
        if (error.cause && "code" in error.cause) {
          if (error.cause.code === "23505") {
            return res.status(409).json({
              error: {
                code: 409,
                message: "A job with these details already exists.",
              },
            });
          }
        }
      }
      return sendError(res, error);
    }
  }
});

// Update a Job
jobRouter.put("/:id", authenticate, async (req: AuthRequest, res) => {
  try {
    const [existingJob] = await db
      .select()
      .from(jobs)
      .where(eq(jobs.id, Number(req.params.id)))
      .limit(1);

    if (!existingJob) {
      throw new Error("Does not exist");
    }

    // make sure users can only update jobs the created
    if (existingJob.user_id !== req.userID) {
      throw new Error("You don't own this job");
    }

    const parsedValues = jobsInsertSchema.partial().parse(req.body);
    const result = await db
      .update(jobs)
      .set(parsedValues)
      .where(eq(jobs.id, Number(req.params.id)))
      .returning();
    const parsedData = jobsSelectSchema.parse(result[0]);
    return sendStatus(res, 200, parsedData);
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

// DELETE
jobRouter.delete("/:id", authenticate, async (req: AuthRequest, res) => {
  try {
    const [existingJob] = await db
      .select()
      .from(jobs)
      .where(eq(jobs.id, Number(req.params.id)))
      .limit(1);

    if (!existingJob) {
      return res.status(404).json({
        error: {
          code: 404,
          message: `A job with ID ${req.params.id} does not exist`,
        },
      });
    }

    // make sure users can only delete jobs the created
    if (existingJob.user_id !== req.userID) {
      throw new Error("You don't own this job");
    }

    const result = await db
      .delete(jobs)
      .where(eq(jobs.id, Number(req.params.id)))
      .returning();

    const parsedData = jobsSelectSchema.parse(result[0]);
    return sendStatus(res, 200, { ...parsedData, deleted: true });
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

export default jobRouter;
