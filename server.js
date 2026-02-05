import express from "express";
import honeypotRoute from "./api/honeypot.route.js";
import dotenv from "dotenv";

dotenv.config()

const app = express();

app.use(express.json({ limit: "2mb" }));

app.use("/api/honeypot", honeypotRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Honeypot server running on port ${PORT}`);
});
