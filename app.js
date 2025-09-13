const express = require("express");
const morgan = require("morgan");
const bcrypt = require("bcrypt");
const app = express();
const userRouter = require("./routes/user.routes");
const dotenv = require("dotenv");
dotenv.config();
const connectToDB = require("./config/db");
connectToDB();

app.use(morgan("dev"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.render("index");
});
app.use("/user", userRouter);

app.listen(3000, () => {
  console.log(`Server is running at http://localhost:${3000}/`);
});
