require("dotenv").config();
const express = require("express");
const fs = require("fs");
const app = express();

app.set("view engine", "pug");

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/contact", (req, res) => {
  const data = fs.readFileSync("./data/contact.txt", "utf-8").split("\n");

  res.render("contact", {
    email: data[0],
    phone: data[1],
    address: data[2]
  });
});

app.get("/users", (req, res) => {
  const users = ["Ash", "Rahul", "Sneha", "Anjali"];
  res.render("users", { users });
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});