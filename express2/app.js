const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.post("/register", (req, res) => {
    console.log(req.body);

    fs.appendFileSync(
        "data.json",
        JSON.stringify(req.body) + "\n",
        "utf8"
    );

    res.send("Registration completed");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});