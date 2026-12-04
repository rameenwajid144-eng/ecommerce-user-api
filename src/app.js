const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Rameen E-Commerce User API is Running!");
});

app.use("/users", userRoutes);

module.exports = app;
