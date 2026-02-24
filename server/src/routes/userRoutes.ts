import { query } from "../lib/db";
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

// Get All Users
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

// Get User by ID
userRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const rows = await query<User>("select * from users where id = $1", [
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

// Create a User
userRouter.post("/", async (req: Request, res: Response) => {
  const { username, password, email } = req.body;
  try {
    const rows = await query<User>(
      "insert into users (username, email, password) values ($1, $2, $3) returning *",
      [username, email, password],
    );
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update a User
userRouter.put("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username, password, email } = req.body;
  try {
    const rows = await query<User>(
      "update users set username=$1, email=$2, password=$3 where id = $4 returning *",
      [username, email, password, id],
    );
    console.log(`Updated ${id} with ${username}, ${email}, ${password}`);
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// DELETE
userRouter.delete("/:id", async (req: Request, res: Response) => {
  // Logik för operation till vår postgresdatabas
  const { id } = req.params;
  try {
    const rows = await query<User>("DELETE from users where id = $1", [id]);
    res.status(204).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default userRouter;
