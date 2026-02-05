import express from "express";
import { runOrchestrator } from "../orchestrator/orchestrator.js";

const router = express.Router();

router.post("/", (req, res) => {
  try {
    const apiKey = req.headers["x-api-key"];
    if (apiKey !== process.env.HONEYPOT_API_KEY) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const result = runOrchestrator(req.body);
    return res.json(result);

  } catch (err) {
    console.error("HONEYPOT ERROR:", err);
    return res.status(500).json({
      error: "Internal error",
      message: err.message
    });
  }
});

export default router;
