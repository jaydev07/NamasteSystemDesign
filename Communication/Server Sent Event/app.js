const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/sse", (req, res) => {

    // sse configuration
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Cache-Control', 'no-cache');

    res.write("data: Data will be sent to client as an event \n\n");

    const interval = setInterval(() => {
        res.write(`data: Server time is ${new Date().toLocaleDateString()} \n\n`);
    },5000);

    req.on('close', () => {
        clearInterval(interval);
    });
});

app.listen(3000, () => {
    console.log("Server listening at 3000");
});