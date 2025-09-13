const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const userModel = require("../models/user.model");

router.get("/test", (req, res) => {
  res.send("Welcome to backend");
});

router.get("/register", (req, res) => {
  res.render("register");
});

router.post(
  "/register",
  body("email").trim().isEmail(),
  body("username").trim().isLength({ min: 4 }),
  body("password").trim().isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req);
    console.log(errors);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        messege: "Invalid data",
      });
    }

    const { username, email, password } = req.body;

    const hassPass = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      username,
      email,
      password: hassPass,
    });

    res.json(newUser);
  }
);

// Login Page routes
router.get("/login", (req, res) => {
  res.render("login");
});

// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const user = await userModel.findOne({ email });
//   if (!user) {
//     return res.status(400).json({
//       errors: [{ msg: "User not found" }],
//       messege: "Invalid credentials",
//     });
//   }

//   const passwordMatch = await bcrypt.compare(password, user.password);
//   if (!passwordMatch) {
//     return res.status(400).json({
//       errors: [{ msg: "Invalid credentials" }],
//       messege: "Invalid credentials",
//     });
//   }

//   res.json({ msg: "Logged in successfully" });
// });

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.json({
      errors: [{ mssg: "User not found" }],
      messege: "Invalid credentials",
    });
  }

  if (!email || !password) {
    return res.status(400).json({
      errors: [{ msg: "Please provide email and password" }],
      messege: "Invalid credentials",
    });
  }

  passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.json({
      errors: [{ msg: "Invalid credentials" }],
      messege: "Wrong password",
    });
  }

  res.json({
    msg: "Logged in successfully",
    user,
    

  });
});

// Get all users
router.get("/users", async (req, res) => {
  const users = await userModel.find(
    {},
    "-password" // exclude password field from the response
  );
  res.json(users);
});

module.exports = router;
