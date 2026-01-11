const validator = require("validator");
function validateUser(data) {
  const mandatoryField = ["firstName", "emailId", "age", "password"];

  const IsAllowed = mandatoryField.every((k) => Object.keys(data).includes(k));

  if (!IsAllowed) throw new Error("Fields Missing");

  if (!validator.isEmail(data.emailId)) throw new Error("invalid Email");

  if (!validator.isStrongPassword(data.password))
    throw new Error("weak password");

  if (!(data.firstName.length >= 3 && data.firstName.length <= 20))
    throw new Error("Name char should be 3-20");

  //password validation
  //firstname>3 max>20
  //email validation
}
module.exports = validateUser;
