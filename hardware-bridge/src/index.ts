import { Server } from "socket.io";

const PORT = Number(process.env.BRIDGE_PORT) || 9100;

const io = new Server(PORT, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {});
