import { Server } from "socket.io";

const PORT = Number(process.env.BRIDGE_PORT) || 9100;

const io = new Server(PORT, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on("scanner:barcode", (data) => {
    io.emit("scanner:barcode", data);
  });

  socket.on("scale:weight", (data) => {
    io.emit("scale:weight", data);
  });

  socket.on("printer:print", (data) => {
    io.emit("printer:print", data);
  });

  socket.on("terminal:pay", (data) => {
    io.emit("terminal:pay", data);
  });

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

console.log(`Hardware Bridge running on ws://localhost:${PORT}`);
