import db from "../db/db";
import { Router, Request, Response } from "express";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sendError } from "../lib/utils";

const userInsertSchema = createInsertSchema(users, {
  email: z.email(),
}).pick({ username: true, email: true, password: true });

const userRouter = Router();

// Get All Users
userRouter.get("/", async (req: Request, res: Response) => {
  return db
    .select()
    .from(users)
    .then((data) => {
      res.status(200).json(data);
    });
});

// Get User by ID
userRouter.get("/:id", async (req: Request, res: Response) => {
  return db
    .select()
    .from(users)
    .where(eq(users.id, Number(req.params.id)))
    .then((data) => {
      res.status(200).json(data);
    });
});

// Create a User
userRouter.post("/", async (req: Request, res: Response) => {
  try {
    const validatedData = userInsertSchema.parse(req.body);
    const result = await db.insert(users).values(validatedData).returning();
    return res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      // Check for Unique Violation (Postgres 23505)
      if ("code" in error && error.code === "23505") {
        return res.status(409).json({
          error: {
            code: 409,
            message: "A user with these details already exists.",
          },
        });
      }
      return sendError(res, error);
    }
  }
});

// Update a User
userRouter.put("/:id", async (req: Request, res: Response) => {
  return db
    .update(users)
    .set(req.body)
    .where(eq(users.id, Number(req.params.id)))
    .returning()
    .then((data) => {
      res.status(200).json(data);
    });
});

// DELETE
userRouter.delete("/:id", async (req: Request, res: Response) => {
  return db
    .delete(users)
    .where(eq(users.id, Number(req.params.id)))
    .then((data) => {
      res.status(204).json(data);
    });
});

export default userRouter;
