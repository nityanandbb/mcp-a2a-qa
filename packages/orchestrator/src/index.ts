import express from "express";
import { z } from "zod";
import { natsConnect } from "./nats";
import { topics } from "@qa/common";

const app = express();
app.use(express.json());

const TaskSchema = z.object({
  runId: z.string(),
  tool: z.enum(["cypress","playwright","k6","zap","lighthouse"]),
  payload: z.record(z.any())
});

const ncPromise = natsConnect();

app.post("/api/run", async (req, res) => {
  const parsed = TaskSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());

  const { nc } = await ncPromise;
  const msg = JSON.stringify(parsed.data);
  await nc.publish(topics.runReq, new TextEncoder().encode(msg));
  res.json({ ok: true, published: topics.runReq });
});

app.listen(5174, () => console.log("Orchestrator on :5174"));
