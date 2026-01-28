function initializeSocket(io) {
  io.on("connection", (socket) => {
    console.log(`⚡: User ${socket.id} just connected!`);

    const rooms = {
      GRAFIK: "GRAFIK",
    };

    const joinRoomHandler = (roomName, description) => {
      socket.join(roomName);
      console.log(`User ${socket.id} joined ${description}: ${roomName}`);
    };

    socket.on("monitorJadwal", () => joinRoomHandler(rooms.GRAFIK, "room grafik monitor"));
  
    socket.on("disconnect", () => {
      console.log(`🔌: User ${socket.id} disconnected`);
    });
  });
}

module.exports = initializeSocket;
