import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const prisma = new PrismaClient();

app.get("/", (req, res) => { res.json({ status: "ok", stack: "RNP" }); });

app.get("/health", (req, res) => { res.json({ status: "ok", stack: "RNP" }); });

app.get("/usuarios", async (req, res) => {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  res.json(users);
});

app.post("/usuarios", async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "name e email obrigatorios" });
  }
  const user = await prisma.user.create({ data: { name, email } });
  res.status(201).json(user);
});

app.put("/usuarios/:id", async (req, res) => {
  const { name, email } = req.body;
  const user = await prisma.user.update({where: { id: req.params.id },data: { name, email }});
  res.json(user);
});

app.delete("/usuarios/:id", async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => { console.log(`Back-end RNP rodando em http://localhost:${PORT}`); });
