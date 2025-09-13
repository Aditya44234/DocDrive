const mongoose = require("mongoose");

const connectToDB = () => {
  mongoose.connect(process.env.DB_URI).then(() => {
    console.log("Connected to DocDriveDB");
  });
};

module.exports = connectToDB;
