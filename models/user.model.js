const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    trim: true,
    required: true,
    lowercase: true,
    unique: true,
    minLength: [4, "Username must be 4 letters long"],
  },

  email: {
    type: String,
    trim: true,
    required: true,
    unique: true,
    minLength: [10, "Incorrect Email"],
  },
  password: {
    type: String,
    trim: true,
    required: true,
    minLength: [5, "Password must be 5 letters long"],
  },
});

const user = mongoose.model("user", userSchema);

module.exports = user;
