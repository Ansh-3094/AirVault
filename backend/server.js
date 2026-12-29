import "dotenv/config";
import bcrypt from "bcryptjs";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "./User.js";

const app = express();
const port = Number(process.env.PORT || 4000);
const jwtSecret = process.env.JWT_SECRET;

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI must be configured.");
}
if (!jwtSecret || Buffer.byteLength(jwtSecret, "utf8") < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters.");
}

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  }),
);
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

const authRoutes = express.Router();
authRoutes.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

function validCredentials(email, password) {
  return (
    typeof email === "string" &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    typeof password === "string" &&
    [...password].length >= 8 &&
    Buffer.byteLength(password, "utf8") <= 72
  );
}

function createSession(user) {
  return {
    token: jwt.sign(
      { role: user.role },
      jwtSecret,
      { subject: user.id, expiresIn: "1h" },
    ),
    user: { id: user.id, email: user.email, role: user.role },
  };
}

authRoutes.post("/register", async (req, res) => {
  const { email, password } = req.body || {};
  if (!validCredentials(email, password)) {
    return res.status(400).json({
      error: "Enter a valid email and a password of 8 to 72 UTF-8 bytes.",
    });
  }

  try {
    const user = await User.create({
      email: email.trim().toLowerCase(),
      passwordHash: await bcrypt.hash(password, 12),
    });
    return res.status(201).json(createSession(user));
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "An account with that email already exists." });
    }
    throw error;
  }
});

authRoutes.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!validCredentials(email, password)) {
    return res.status(400).json({ error: "Invalid email or password." });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
    "+passwordHash",
  );
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  return res.json(createSession(user));
});

app.use("/api/auth", authRoutes);
app.use((error, _req, res, _next) => {
  console.error("API request failed:", error);
  res.status(error.status || 500).json({ error: "Request failed." });
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(port, () => {
  console.log(`AirVault API listening on port ${port}.`);
});
