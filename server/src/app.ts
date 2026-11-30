import express from "express";
import cors from "cors";

import contactRoutes from "./routes/contact.routes";

const app = express();

// Middleware (must come BEFORE the routes)
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API is running");
});

app.use("/api/contact", contactRoutes);

export default app;