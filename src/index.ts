import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { shifts } from "./routes/shifts.js";
import { users } from "./routes/users.js";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ ok: true }));
app.use("/shifts", shifts);
app.use("/users", users);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`✅ API running on port ${port}`));
