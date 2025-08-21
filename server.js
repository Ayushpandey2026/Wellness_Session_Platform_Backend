import "dotenv/config.js";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import sessionRoutes from "./routes/sessions.js";

const app = express();

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN?.split(",") || ["http://localhost:5173"],
    credentials: false
  })
);
app.use(morgan("dev"));
app.use(express.json());

// routes
app.use(authRoutes);
app.use(sessionRoutes);

app.get("/", (_req, res) => res.send("Arvyax API OK"));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

connectDB(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
});
