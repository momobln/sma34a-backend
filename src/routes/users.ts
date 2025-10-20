import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
export const users = Router();

// ✅ مخطط التحقق من البيانات
const userSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).optional(),
  phone: z.string().optional(),
  role: z.enum(["USER", "ADMIN"]).optional(),
});

// 🔹 عرض جميع المستخدمين
users.get("/", async (_req, res) => {
  try {
    const all = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(all);
  } catch (err) {
    res.status(500).json({ error: "حدث خطأ أثناء تحميل المستخدمين" });
  }
});

// 🔹 إنشاء مستخدم جديد
users.post("/", async (req, res) => {
  const parsed = userSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  try {
    const user = await prisma.user.create({ data: parsed.data });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: "فشل إنشاء المستخدم" });
  }
});

// 🔹 تعديل مستخدم
users.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const parsed = userSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  try {
    const updated = await prisma.user.update({
      where: { id },
      data: parsed.data,
    });
    res.json(updated);
  } catch {
    res.status(404).json({ error: "المستخدم غير موجود" });
  }
});

// 🔹 حذف مستخدم
users.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({ where: { id } });
    res.json({ ok: true });
  } catch {
    res.status(404).json({ error: "المستخدم غير موجود" });
  }
});
