const bcrypt = require("bcrypt");
const password = "Anirudh@123";

//hashcode+salt
async function Hashing() {
  const salt = await bcrypt.genSalt(10);
  const hashpass = await bcrypt.hash(password, salt);
  console.log(hashpass);
  console.log(salt);
}
Hashing();
