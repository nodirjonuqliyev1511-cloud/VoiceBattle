const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

// Все игровые комнаты
const rooms = {};

app.use(express.static("public"));

io.on("connection", (socket) => {

    console.log("🟢 Подключился:", socket.id);

    // Создание комнаты
    socket.on("createRoom", (maxPlayers) => {

        const roomCode = generateRoomCode();

        rooms[roomCode] = {
            maxPlayers,
            players: []
        };

        socket.emit("roomCreated", {
            roomCode,
            maxPlayers
        });

        console.log("🎮 Комната создана:", roomCode);

    });

    socket.on("disconnect", () => {

        console.log("🔴 Отключился:", socket.id);

    });

});

server.listen(PORT, () => {

    console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);

});

function generateRoomCode() {

    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    let code = "";

    for(let i=0;i<6;i++){

        code += chars[Math.floor(Math.random()*chars.length)];

    }

    return code;

}