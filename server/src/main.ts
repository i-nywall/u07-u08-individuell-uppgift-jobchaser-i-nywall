import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/users";
import jobRouter from "./routes/jobs";
import authRouter from "./routes/auth";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

//middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/v1/users", userRouter);
app.use("/api/v1/jobs", jobRouter);
app.use("/api/v1/auth", authRouter);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// Catch all
app.use((req, res) => {
  console.log(`Received request for ${req.path}`);
  res.status(404).send("Route not found");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
