import db from "../db/db";
import { Router, Request, Response } from "express";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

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
  return db
    .insert(users)
    .values(req.body)
    .returning()
    .then((data) => {
      res.status(200).json(data);
    });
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
