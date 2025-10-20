import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { shiftInputSchema } from "../lib/zod.js";

const prisma = new PrismaClient();
export const shifts = Router();

// list all shifts
shifts.get("/", async (_req: Request, res: Response) => {
  const list = await prisma.shift.findMany({ orderBy: { date: "desc" } });
  res.json(list);
});

// create new shift
shifts.post("/", async (req: Request, res: Response) => {
  const parsed = shiftInputSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const shift = await prisma.shift.create({ data: parsed.data });
  res.status(201).json(shift);
});

// update shift
shifts.patch("/:id", async (req: Request, res: Response) => {
  const parsed = shiftInputSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { id } = req.params;
  const updated = await prisma.shift.update({ where: { id }, data: parsed.data });
  res.json(updated);
});

// delete shift
shifts.delete("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.shift.delete({ where: { id } });
  res.json({ ok: true });
});
