const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");
const { Pool } = require("pg");

dotenv.config();

const app = express();
const server = http.createServer(app);

/* ===============================
   ✅ PostgreSQL Connection
================================*/
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: process.env.NODE_ENV === "production"
    ? { rejectUnauthorized: false }
    : false,
});

pool.connect()
  .then(() => console.log("✅ PostgreSQL Connected"))
  .catch(err => console.log("❌ DB Error:", err.message));

/* ===============================
   ✅ Middleware
================================*/
app.use(cors({
  origin: "*",   // later you can replace with your vercel URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

/* ===============================
   ✅ Health Check Route (IMPORTANT for Render)
================================*/
app.get("/", (req, res) => {
  res.send("🚀 Agrilink Backend Running");
});

/* ===============================
   ✅ Routes
================================*/
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/orders", require("./routes/ordersRoutes"));

/* ===============================
   ✅ Socket.io Setup
================================*/
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("🔌 User Connected:", socket.id);

  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    console.log(`📦 Joined Room: ${roomId}`);
  });

  socket.on("sendMessage", ({ roomId, message }) => {
    console.log("📩 Message:", message);
    io.to(roomId).emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("❌ User Disconnected:", socket.id);
  });
});

/* ===============================
   ✅ Start Server (Render Compatible)
================================*/
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});