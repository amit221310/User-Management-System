import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "12345678",
  database: "student_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true
});

app.listen(8081, () => {
  console.log("Server running on port 8081");
});


app.post("/signup", async (req, res) => {
  try {
    const {
      userType,
      tid,
      name,
      father,
      mother,
      address,
      mobile,
      dob,
      email,
      password,
      gender,
      language,
      course,
      position,
      highest
    } = req.body;

    console.log(userType)
    if (!userType || !name || !email || !password) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const [existing] = await db.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );
    if (existing.length > 0) return res.status(400).json({ message: "Email already exists" });
    
    await db.execute(
      `INSERT INTO users 
      (userType, tid, name, father, mother, address, mobile, dob, email, password, gender, language, course, position, highest)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        userType,
        tid ,
        name,
        father ,
        mother,
        address ,
        mobile ,
        dob ,
        email,
        password,
        gender ,
        language,
        course ,
        position,
        highest 
      ]
    );

    res.status(201).json({ message: "Signup Successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password, userType } = req.body;
    console.log(req.body)
    if (!email || !password || !userType) {
      return res.status(400).json({ message: "All fields required" });
    }

    const [users] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    console.log(users)
    if (users.length === 0) return res.status(404).json({ message: "User not found" });

    const user = users[0];

    if (user.userType.toLowerCase() !== userType.toLowerCase()) {
      return res.status(401).json({ message: "Wrong user type selected" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Wrong password" });
    }

    user.languages = user.language ? user.language.split(",") : [];

    res.json({ message: "Login successful", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

app.get("/users", async (req, res) => {
  try {
    const [data] = await db.execute("SELECT * FROM users WHERE userType != 'Admin'");
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

app.get("/user/:id", async (req, res) => {
  try {
    const [data] = await db.execute("SELECT * FROM users WHERE id = ?", [req.params.id]);
    if (data.length === 0) return res.status(404).json({ message: "User not found" });
    const user = data[0];
    user.languages = user.language ? user.language.split(",") : [];
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

app.put("/updateuser/:id", async (req, res) => {
  try {
    const {
      tid,
      name,
      father,
      mother,
      address,
      mobile,
      dob,
      email,
      password,
      gender,
      languages,
      course,
      position,
      highest
    } = req.body;
    console.log(req.body)
    const languageStr = languages && languages.length > 0 ? languages.join(" ") : null;
              
    await db.execute(
      `UPDATE users SET
        tid = ?, 
        name = ?, 
        father = ?, 
        mother = ?, 
        address = ?,
        mobile = ?, 
        dob = ?, 
        email = ?, 
        password = ?,
        gender = ?, 
        language = ?, 
        course = ?,
        position = ?,
        highest = ?
       WHERE id = ?`,
      [
        tid,
        name,
        father,
        mother,
        address,
        mobile,
        dob,
        email,
        password,
        gender,
        languageStr,
        course,
        position,
        highest,
        Number(req.params.id)
      ]
    );

    res.json({ message: "User Updated Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error", ids : req.params.id });
  }
});

app.delete("/delete-user/:id", async (req, res) => {
  try {
    await db.execute("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ message: "User Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});