import { z } from "zod";

export const shiftInputSchema = z.object({
  place: z.string().min(1),
  date: z.string().datetime(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime()
});
