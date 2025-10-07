const express = require("express");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { Server } = require("socket.io");

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Connecting websocket
io.on("connection", (socket) => {

    console.log("Socket Connection established");

    // Listening to channel for receving message 
    socket.on("chat message", (msg) => {
        console.log("Received message", msg);
        // Broadcasting the message to all the clients
        io.emit("chat message", msg);
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected!");
    });
})

server.listen(3000, () => {
    console.log("Server is open at 3000");
});