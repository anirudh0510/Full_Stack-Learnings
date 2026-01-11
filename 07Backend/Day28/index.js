const express = require("express");
const app = express();
const main = require("./aichat");

app.use(express.json());

const chattingHistory = {};
//we will install our user chat history here
//key value pair me
//key=id
//value=Array;

app.post("/chat", async (req, res) => {
  const { id, msg } = req.body;

  if (!chattingHistory[id]) {
    chattingHistory[id] = [];
  }

  //extract user history
  const History = chattingHistory[id];

  //history+current in array
  const promptmessage = [
    ...History,
    {
      role: "user",
      parts: [{ text: msg }],
    },
  ];
  const answer = await main(promptmessage);

  //user questions insertion
  //model response inserttion
  History.push({ role: "user", parts: [{ text: msg }] });
  History.push({ role: "user", parts: [{ text: answer }] });
  res.send(answer);
});

app.listen(3000, () => {
  console.log("listening at port 3000");
});
