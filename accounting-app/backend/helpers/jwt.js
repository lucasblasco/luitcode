const jwt = require("jsonwebtoken");

const generateJwt = (uid, firstName, lastName) => {
  return new Promise((resolve, reject) => {
    const payload = { uid, firstName, lastName };
    jwt.sign(payload, process.env.SECRET_JWT_SEED, { expiresIn: "2h" }, (err, token) => {
      if (err) {
        reject("No se pudo generar la autenticación");
      }
      resolve(token);
    });
  });
};

module.exports = { generateJwt };
