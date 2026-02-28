import dotenv from "dotenv";
dotenv.config();
import express from "express";

const app = express();
const port = 7000;

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/twitter", (req, res) => {
  res.send("gaurav.com");
});

app.get("/login", (req, res) => {
  res.send("<h1> please login at chai aur code </h1>");
});

app.get("/youtube", (req, res) => {
  res.send("<h2> Chai aur Code </h2>");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
