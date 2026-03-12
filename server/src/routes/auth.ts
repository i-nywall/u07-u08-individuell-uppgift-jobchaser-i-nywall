import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { Router } from "express";
import z from "zod";
import { users } from "../db/schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../db/db";
import "dotenv/config";
import { sendError, sendStatus } from "../lib/utils";
import { DrizzleQueryError, eq } from "drizzle-orm";

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET;
const authRouter = Router();

if (typeof JWT_SECRET === "undefined") {
  throw new Error("JWT_SECRET is not set");
}

const userSignUpSchema = createInsertSchema(users, {
  email: z.email(),
}).pick({ username: true, email: true, password: true });
const userSignInSchema = userSignUpSchema.pick({
  email: true,
  password: true,
});
const userFullSelectSchema = createSelectSchema(users);
const userSelectSchema = userFullSelectSchema.omit({ password: true });

authRouter.post("/signup", async (req, res) => {
  console.log(`Received request for ${req.path}`);
  console.log("body", req.body);
  try {
    // get username, email, password
    const parsedData = userSignUpSchema.parse(req.body);

    // hash password
    const hashedPassword = await bcrypt.hash(parsedData.password, SALT_ROUNDS);

    // create user.
    // almost the same as the create user route
    const [user] = await db
      .insert(users)
      .values({ ...parsedData, password: hashedPassword })
      .returning();

    const parsedUser = userSelectSchema.parse(user);

    // generate jwt token
    const token = jwt.sign({ userID: parsedUser.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    return sendStatus(res, 201, { ...parsedUser, token });
  } catch (error) {
    // same error handling as create user route
    if (error instanceof Error) {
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

authRouter.post("/signIn", async (req, res) => {
  try {
    // get email, password
    const parsedData = userSignInSchema.parse(req.body);

    // check if user exists
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, parsedData.email));
    if (!user) {
      return res.status(401).json({
        error: { code: 401, message: "No user exists with these details" },
      });
    }
    const parsedUser = userFullSelectSchema.parse(user);

    const { password, ...userNoPassword } = parsedUser;
    const passwordMatch = await bcrypt.compare(parsedData.password, password);

    if (!passwordMatch) {
      return res.status(401).json({
        error: { code: 401, message: "Password does not match" },
      });
    }

    // generate jwt token
    const token = jwt.sign({ userId: parsedUser.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    return sendStatus(res, 200, { ...userNoPassword, token });
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
});

export default authRouter;
