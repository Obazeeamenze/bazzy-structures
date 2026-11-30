import express from "express";
import cors from "cors";

import contactRoutes from "./routes/contact.routes";

const app = express();

// Middleware (must come BEFORE the routes)
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API is running");
});

app.use("/api/contact", contactRoutes);

// Not found handler (must be LAST)
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

export default app;