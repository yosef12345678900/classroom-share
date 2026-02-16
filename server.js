const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// תיקיית uploads
const uploadFolder = path.join(__dirname, "public", "uploads");
if(!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder, { recursive: true });

// רשימת קישורים (פשוט שמירה בזיכרון)
let links = [];

// הגדרת multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => cb(null, file.originalname)
});
const upload = multer({ storage });

// קבצים סטטיים
app.use(express.static("public"));
app.use(express.json());

// העלאת קבצים
app.post("/upload", upload.array("files"), (req, res) => {
  res.sendStatus(200);
});

// קבלת רשימת קבצים
app.get("/files", (req, res) => {
  fs.readdir(uploadFolder, (err, files) => {
    if(err) return res.status(500).send("שגיאה בקריאת הקבצים");
    res.json(files);
  });
});

// הוספת קישורים
app.post("/add-link", (req, res) => {
  const { link } = req.body;
  if(link) {
    links.push(link);
    res.sendStatus(200);
  } else {
    res.sendStatus(400);
  }
});

// החזרת רשימת קישורים
app.get("/links", (req, res) => {
  res.json(links);
});

// הפעלת השרת
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
