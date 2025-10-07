const express = require("express");
const app = express();

let data = "Initial data";
let waitingClients = [];

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/getData", (req, res) => {

    if (data !== req.query.lastData) {
        res.send({data});
    }
    else {
        waitingClients.push(res);
    }
});

app.get("/updateData", (req, res) => {
    data = req.query.data;

    while(waitingClients.length > 0) {
        const client = waitingClients.pop();
        client.send({ data });
    }

    res.send({ data });
});

app.listen(3000, () => {
    console.log("Server listening at 3000");
});