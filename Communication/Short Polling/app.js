const express = require("express");
const app = express();

let data = "Initial data";
app.get("/", (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.get("/getData", (req, res) => {
    res.send({ data });
});

app.get("/updateData", (req, res) => {
    data = req.query.data;
    res.send({data});
});

app.listen(3000, () => {
    console.log("Server listning on port 3000");
});