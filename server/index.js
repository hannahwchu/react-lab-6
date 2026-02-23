import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT || 3306),
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

/* -------------------------
   HEALTH CHECK
-------------------------- */
app.get("/health", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok");
    res.json({ ok: true, rows });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

/* -------------------------
   VIEW TABLE STRUCTURE
-------------------------- */
app.get("/employees-columns", async (req, res) => {
  try {
    const [rows] = await pool.query("DESCRIBE employees");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------------------------
   READ ALL EMPLOYEES
-------------------------- */
app.get("/employees", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM employees ORDER BY employee_id DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------------------------
   CREATE EMPLOYEE
-------------------------- */
app.post("/employees", async (req, res) => {
  try {
    const { first_name, last_name, email, birthdate, salary } = req.body;

    const [result] = await pool.query(
      `INSERT INTO employees (first_name, last_name, email, birthdate, salary)
       VALUES (?, ?, ?, ?, ?)`,
      [
        first_name ?? null,
        last_name ?? null,
        email ?? null,
        birthdate ?? null,
        salary ?? null,
      ]
    );

    res.status(201).json({ employee_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------------------------
   UPDATE EMPLOYEE
-------------------------- */
app.put("/employees/:employee_id", async (req, res) => {
  try {
    const { employee_id } = req.params;
    const { first_name, last_name, email, birthdate, salary } = req.body;

    await pool.query(
      `UPDATE employees
       SET first_name=?, last_name=?, email=?, birthdate=?, salary=?
       WHERE employee_id=?`,
      [
        first_name ?? null,
        last_name ?? null,
        email ?? null,
        birthdate ?? null,
        salary ?? null,
        employee_id,
      ]
    );

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------------------------
   DELETE EMPLOYEE
-------------------------- */
app.delete("/employees/:employee_id", async (req, res) => {
  try {
    const { employee_id } = req.params;

    await pool.query(
      "DELETE FROM employees WHERE employee_id=?",
      [employee_id]
    );

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------------------------
   START SERVER
-------------------------- */
const port = Number(process.env.PORT || 5050);
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});