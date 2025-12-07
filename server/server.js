require("dotenv").config(); // <-- MUST be at the very top
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const connectDB = require("./config/db");
const productRoutes = require("./routes/inventoryRoutes");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Connect to MongoDB
connectDB(); // now process.env.MONGO_URI is loaded

// Middleware
app.use(cors());
app.use(express.json());

// Make io available in req for controllers
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routes
app.use("/api/inventory", productRoutes);

// Socket.io
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.on("disconnect", () => console.log("User disconnected:", socket.id));
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
