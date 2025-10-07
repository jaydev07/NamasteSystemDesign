const express = require("express");
const bodyParser = require("body-parser");
const client = require("./client");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    client.getAll(null, (err, data) => {
        if (!err) {
            res.send({ customers: data.customers }); 
        }
    })
})

app.get("/customer/:id", (req, res) => {
    client.get({ id: req.params.id }, (err, data) => {
        if (!err) {
            res.send({customer: data.customer});
        }
    })
})

app.post('/create', () => {

})

app.post('/update', () => {

})

app.post('/remove', () => {

})

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
})
