const express = require("express");
const app = express();

app.use(
  "/user",
  (req, res) => {
    res.send("helloji");
  },
  (req, res) => {
    console.log("Hello i am second");
  }
);

app.listen(3000, () => {
  console.log("Listening at port 3000");
});
