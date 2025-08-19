import express, { NextFunction, Request, Response } from "express";
import fs from "fs";
import https from "https";
import cors from "cors";
import "express-async-errors";

import { routes } from "./routes";

const app = express();

app.use(cors());

app.use(express.json());

app.use(routes);

app.use(
  (err: Error, request: Request, response: Response, next: NextFunction) => {
    if (err instanceof Error) {
      return response.status(400).json({
        message: err.message,
      });
    }
    return response.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
);

app.listen(3000, () => console.log("Server is running"));

https
  .createServer(
    {
      cert: fs.readFileSync("src/ssl/code.crt"),
      key: fs.readFileSync("src/ssl/code.key"),
    },
    app
  )
  .listen(3001, () => console.log("Https em funcionamento"));
