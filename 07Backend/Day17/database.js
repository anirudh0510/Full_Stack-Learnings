const mongoose = require("mongoose");

async function main() {
  await mongoose.connect(
    "mongodb+srv://darkstarchampion05:Darkstar1!123@coddingadda.h0mdmkv.mongodb.net/Instagram"
  ); // <- Added missing closing parenthesis
}

module.exports = main;
