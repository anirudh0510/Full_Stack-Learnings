const jwt = require("jsonwebtoken");
const User = require("./Models/users");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      throw new Error("Token doesnt exist ");
    }

    const payload = jwt.verify(token, process.env.SECRET_KEY);

    // console.log(payload);
    const { _id } = payload;
    if (!_id) {
      throw new Error("id is missing");
    }
    const result = await User.findById(payload._id);

    if (!result) {
      throw new Error("USer Doesn't exist");
    }
    req.result = result;
    next();
  } catch (err) {
    res.send("Error" + err.message);
  }
};
modulde.export = userAuth;
