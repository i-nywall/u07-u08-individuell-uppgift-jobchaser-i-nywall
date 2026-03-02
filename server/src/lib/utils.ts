import { Router, Request, Response } from "express";
import * as apiTypes from "../types/api";
import z from "zod";

export function sendStatus(res: Response, status: number, data: apiTypes.Data) {
  return res.status(status).json({ data: data });
}

export function sendError(res: Response, error: Error) {
  let response: apiTypes.Error;
  if (error instanceof z.ZodError) {
    response = {
      code: 400,
      message: error.issues[0].message,
      errors: error.issues,
    };
  } else {
    console.error("Unexpected Error:", error);
    response = {
      code: 500,
      message: "Internal Server Error",
    };
  }
  return res.status(response.code).json({ error: response });
}
