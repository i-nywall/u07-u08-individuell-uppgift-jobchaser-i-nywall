import { query } from "../db";
import { Router, Request, Response } from "express";

interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const userRouter = Router();

userRouter.get("/", async (req: Request, res: Response) => {
  try {
    const rows = await query<User>("select * from users");
    console.log(rows);
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default userRouter;
