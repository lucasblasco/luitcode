const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const { generateJwt } = require("../../helpers/jwt");

const CreateUser = async (firstName, lastName, email, password) => {
  let user = await User.findOne({ email });
  if (user) {
    return {
      ok: false,
      errors: "El email que intenta registrar ya existe",
    };
  }

  user = new User({ firstName, lastName, email, password });
  const salt = bcrypt.genSaltSync();
  user.password = bcrypt.hashSync(password, salt);

  await user.save();

  const token = await generateJwt(user.id, user.firstName, user.lastName);

  return {
    ok: true,
    uid: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    token,
  };
};

module.exports = { CreateUser };
