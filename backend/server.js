import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();

// ✅ Enable CORS for frontend port 5173
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));

// --- your routes ---
app.post("/save-signature", (req, res) => {
  const imageData = req.body.image;
  const base64Data = imageData.replace(/^data:image\/png;base64,/, "");
  fs.writeFileSync(`./signatures/${Date.now()}.png`, base64Data, "base64");
  res.json({ success: true });
});

app.get("/signatures", (req, res) => {
  const files = fs.readdirSync("./signatures");
  res.json(files);
});

app.use("/signatures", express.static("signatures"));

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
