const { generateJwt } = require("../../helpers/jwt");

const RenewToken = async (uid, firstName, lastName) => {
  const token = await generateJwt(uid, firstName, lastName);

  return {
    ok: true,
    token,
    uid,
    firstName,
    lastName,
  };
};

module.exports = { RenewToken };
