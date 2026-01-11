const express = require("express");

const app = express();

//parsing karni hoti hai
app.use(express.json()); //this is written to convert json format data=>JS object

app.use("/user", (req, res) => {
  res.send({ name: "ANirudh" });
});

app.listen(4000, () => {
  console.log("Listening at 4000");
});
