const express = require("express");
const authRouter = express.Router();
const User = require("./Models/users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Uncomment this if you have a validation function
// const { validUser } = require("./utils/validUser");

authRouter.post("/register", async (req, res) => {
  try {
    // validUser(req.body); // if you have a custom validator

    req.body.password = await bcrypt.hash(req.body.password, 10);

    await User.create(req.body);
    res.send("User Registered Successfully");
  } catch (err) {
    res.send("Error " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ emailId: req.body.emailId });

    if (!user) throw new Error("Invalid credentials");

    const isMatch = await bcrypt.compare(req.body.password, user.password);

    if (!isMatch) throw new Error("Invalid credentials");

    const token = jwt.sign(
      { _id: user._id, emailId: user.emailId },
      "Rohit@13412$"
    );

    res.cookie("token", token);
    res.send("Login Successfully");
  } catch (err) {
    res.send("Error: " + err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  try {
    res.cookie("token", "", { expires: new Date(0) });
    res.send("Logout Successfully");
  } catch (err) {
    res.send("Error: " + err.message);
  }
});

module.exports = authRouter; // ✅ This is the correct export
b;
