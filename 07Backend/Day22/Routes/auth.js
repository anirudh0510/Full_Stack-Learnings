const express = require("express");
const authRouter = express.Router();
const User = require("./Models/users");
const bcrypt = require("bcrypt");

authRouter.post("/register", async (req, res) => {
  try {
    // Validate kya uske andar firstName
    validUser(req.body);

    //  converting password into hashing
    req.body.password = await bcrypt.hash(req.body.password, 10);

    await User.create(req.body);
    res.send("User Registered Successfully");
  } catch (err) {
    res.send("Error " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    // validate karna

    const people = await User.findOne({ emailId: req.body.emailId });

    // if(!(req.body.emailId===people.emailId))
    //     throw new Error("Invalid credentials");

    const IsAllowed = await bcrypt.compare(req.body.password, people.password);

    if (!IsAllowed) throw new Error("Invalid credentials");

    // jwt token

    const token = jwt.sign(
      { _id: people._id, emailId: people.emailId },
      "Rohit@13412$"
    );

    res.cookie("token", token);
    res.send("Login Successfully");
  } catch (err) {
    res.send("Error: " + err.message);
  }
});
modulde.exports = authRouter;
