const { response } = require("express");
const jwt = require("jsonwebtoken");

const checkJwt = (req, res = response, next) => {
  const token = req.header("x-token");
  if (!token) {
    return res.status(401).json({
      ok: false,
      errors: "No se especificó un token",
    });
  }

  try {
    const { uid, firstName, lastName } = jwt.verify(token, process.env.SECRET_JWT_SEED);
    req.uid = uid;
    req.firstName = firstName;
    req.lastName = lastName;
  } catch (error) {
    return res.status(401).json({
      ok: false,
      errors: "Token no válido",
    });
  }

  next();
};

module.exports = { checkJwt };
