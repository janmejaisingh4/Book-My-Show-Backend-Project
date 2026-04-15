import express from "express";
import pg from "pg";
import { dirname } from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";

// NEW IMPORTS
import authRoutes from "./src/routes/auth.routes.js";
import { authMiddleware } from "./src/middleware/auth.middleware.js";

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const port = process.env.PORT || 8080;

const { Pool } = pg;

// ✅ SINGLE POOL (REUSED EVERYWHERE)
export const pool = new Pool({
  host: "localhost",
  port: 5433,
  user: "postgres",
  password: "postgres",
  database: "sql_class_2_db",
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 0,
});

const app = express();
app.use(cors());
app.use(express.json());

/**
 * =========================
 * EXISTING ROUTES (UNCHANGED)
 * =========================
 */

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Get all seats
app.get("/seats", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM seats");
    res.send(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch seats" });
  }
});

/**
 * =========================
 * 🔐 AUTH ROUTES (NEW)
 * =========================
 */
app.use("/auth", authRoutes);

/**
 * =========================
 * 🎟️ PROTECTED BOOKING ROUTE
 * =========================
 */

// ✅ Now booking requires login
app.put("/:id/:name", authMiddleware, async (req, res) => {
  const id = req.params.id;
  const name = req.params.name;

  let conn;

  try {
    conn = await pool.connect();

    // BEGIN TRANSACTION
    await conn.query("BEGIN");

    // 🔒 LOCK ROW (PREVENT RACE CONDITION)
    const selectQuery = `
      SELECT * FROM seats 
      WHERE id = $1 AND isbooked = 0 
      FOR UPDATE
    `;

    const result = await conn.query(selectQuery, [id]);

    if (result.rowCount === 0) {
      await conn.query("ROLLBACK");
      return res.status(400).json({
        message: "Seat already booked",
      });
    }

    // ✅ UPDATE WITH USER INFO
    const updateQuery = `
      UPDATE seats 
      SET isbooked = 1, name = $2 
      WHERE id = $1
      RETURNING *
    `;

    const updateResult = await conn.query(updateQuery, [id, name]);

    // COMMIT
    await conn.query("COMMIT");

    res.status(200).json({
      message: "Seat booked successfully",
      booking: updateResult.rows[0],
      userId: req.user.userId, // from JWT
    });

  } catch (err) {
    console.error(err);

    if (conn) {
      await conn.query("ROLLBACK");
    }

    res.status(500).json({
      message: "Booking failed",
    });

  } finally {
    if (conn) conn.release(); // ✅ ALWAYS RELEASE
  }
});

/**
 * =========================
 * 🚀 START SERVER
 * =========================
 */

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});