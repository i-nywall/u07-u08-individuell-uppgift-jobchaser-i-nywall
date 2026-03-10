import db from "../db/db";
import { Router, Request, Response } from "express";
import { users } from "../db/schema";
import { DrizzleQueryError, eq } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { sendError, sendStatus } from "../lib/utils";
import { authenticate, AuthRequest } from "../middleware/auth";

const userInsertSchema = createInsertSchema(users, {
  email: z.email(),
}).pick({ username: true, email: true, password: true });

const userSelectSchema = createSelectSchema(users).omit({ password: true });
const usersArraySchema = z.array(userSelectSchema);
const userRouter = Router();

// Get All Users
userRouter.get("/", async (req, res) => {
  try {
    const result = await db.select().from(users);
    const parsedData = usersArraySchema.parse(result);
    return sendStatus(res, 200, { items: parsedData });
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

// Get User by ID
userRouter.get("/:id", async (req, res) => {
  try {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, Number(req.params.id)))
      .limit(1);
    const parsedData = userSelectSchema.parse(result[0]);
    return sendStatus(res, 200, parsedData);
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

// Create a User
// maybe this should be removed? and only signup should be allowed?
userRouter.post("/", async (req, res) => {
  try {
    const validatedData = userInsertSchema.parse(req.body);
    const result = await db.insert(users).values(validatedData).returning();
    return res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      // wow that's a lot of if statments
      if (error instanceof DrizzleQueryError) {
        if (error.cause && "code" in error.cause) {
          if (error.cause.code === "23505") {
            return res.status(409).json({
              error: {
                code: 409,
                message: "A user with these details already exists.",
              },
            });
          }
        }
      }
      return sendError(res, error);
    }
  }
});

// Update a User
userRouter.put("/:id", authenticate, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);

    if (id !== req.userID) {
      throw new Error("You can't modify this user");
    }

    const parsedValues = userInsertSchema.partial().parse(req.body);
    const result = await db
      .update(users)
      .set(parsedValues)
      .where(eq(users.id, id))
      .returning();
    const parsedData = userSelectSchema.parse(result[0]);
    return sendStatus(res, 200, parsedData);
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

// DELETE
userRouter.delete("/:id", authenticate, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);

    if (id !== req.userID) {
      throw new Error("You can't delete this user");
    }
    const result = await db.delete(users).where(eq(users.id, id)).returning();

    if (result.length === 0) {
      return res.status(404).json({
        error: {
          code: 404,
          message: `A user with ID ${req.params.id} does not exist`,
        },
      });
    }

    const parsedData = userSelectSchema.parse(result[0]);
    return sendStatus(res, 200, { ...parsedData, deleted: true });
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

export default userRouter;
