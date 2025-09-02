import express from "express";
import mysql from "mysql2";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Setup EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MySQL/TiDB Cloud connection
const connection = mysql.createConnection({
  host: "gateway01.ap-southeast-1.prod.aws.tidbcloud.com", // TiDB host
  port: 4000,                                               // TiDB port
  user: "3hBkFGrkuwvLoBZ.root",
  password: "5Qw5ty5fU315QlPN",
  database: "test",
  ssl: {
    rejectUnauthorized: true
  }
});

// Test DB connection
connection.connect((err) => {
  if (err) {
    console.error("DB connection error:", err.message);
  } else {
    console.log("Connected to TiDB Cloud!");
  }
});

// Render login page
app.get("/", (req, res) => {
  res.render("index", { message: null });
});

// Handle login (with ?secure=true or false)
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const secure = req.query.secure === "true";

    if (!secure) {
      // ❌ Insecure query (vulnerable to SQLi)
      const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
      connection.query(query, (err, results) => {
        if (err) {
          console.log("error", err);
          return res.render("index", { message: "DB Error!" });
        }
        console.log("Result", results);
        if (results?.length > 0) {
          res.render("index", { message: "✅ Logged in (Insecure)" + JSON.stringify(results), });
        } else {
          res.render("index", { message: "❌ Invalid credentials (Insecure)" });
        }
      });
    } else {
      // ✅ Secure query (Prepared Statement)
      const query = "SELECT * FROM users WHERE username = ? AND password = ?";
      connection.query(query, [username, password], (err, results) => {
        if (err) return res.render("index", { message: "DB Error!" });
        if (results?.length > 0) {
          res.render("index", { message: "✅ Logged in (Secure)" + results });
        } else {
          res.render("index", { message: "❌ Invalid credentials (Secure)" });
        }
      });
    }
  } catch (error) {
    console.log("Error", error);
  }

});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
