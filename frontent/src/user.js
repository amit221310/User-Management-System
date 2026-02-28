import express from "express";
import db from "../db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const [data] = await db.execute("SELECT * FROM users WHERE userType != 'Admin'");
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const [data] = await db.execute("SELECT * FROM users WHERE id = ?", [req.params.id]);
    if (data.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { userType, tid, name, father, mother, address, mobile, dob, email, password, gender, language, course, position, highest } = req.body;

    if (!userType || !name || !email || !password) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const [existing] = await db.execute("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) return res.status(400).json({ message: "Email already exists" });

    await db.execute(
      `INSERT INTO users (userType, tid, name, father, mother, address, mobile, dob, email, password, gender, language, course, position, highest)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userType, tid || null, name, father || null, mother || null, address || null, mobile || null, dob || null, email, password, gender || null, language || null, course || null, position || null, highest || null]
    );

    res.status(201).json({ message: "Signup Successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { tid, name, father, mother, address, mobile, dob, email, password, gender, language, course, position, highest } = req.body;
    const formattedDOB = dob ? new Date(dob).toISOString().split("T")[0] : null;

    await db.execute(
      `UPDATE users SET
        tid = ?, name = ?, father = ?, mother = ?, address = ?,
        mobile = ?, dob = ?, email = ?, password = ?,
        gender = ?, language = ?, course = ?, position = ?, highest = ?
       WHERE id = ?`,
      [tid || null, name, father || null, mother || null, address || null,
       mobile || null, formattedDOB, email, password, gender || null, language || null, course || null,
       position || null, highest || null, req.params.id]
    );

    res.json({ message: "User Updated Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await db.execute("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ message: "User Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

