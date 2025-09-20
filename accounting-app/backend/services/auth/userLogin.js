const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const { generateJwt } = require("../../helpers/jwt");

const LoginUser = async (email, password) => {
  const user = await User.findOne({ email });
  let isValid = true;
  isValid = !user;
  isValid = user && bcrypt.compareSync(password, user.password);

  if (!isValid) {
    return {
      ok: false,
      errors: "Credenciales incorrectas",
    };
  }

  const token = await generateJwt(user.id, user.firstName, user.lastName);

  return {
    ok: true,
    uid: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    token,
  };
};

module.exports = { LoginUser };
