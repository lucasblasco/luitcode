const express = require("express");
const { check } = require("express-validator");
const router = express.Router();
const { checkJwt } = require("../middlewares/checkJwt");

const { fieldValidator } = require("../middlewares/field-validator");
const { registerUser, loginUser, renewToken } = require("../controllers/auth");

router.post(
  "/",
  [
    check("email", "El correo electrónico es obligatorio").isEmail(),
    check("password", "La contraseña debe ser mayor a 6 caracteres").isLength({ min: 6 }),
    fieldValidator,
  ],
  loginUser
);

router.post(
  "/register",
  [
    check("firstName", "El nombre es obligatorio").not().isEmpty(),
    check("lastName", "El apellido es obligatorio").not().isEmpty(),
    check("email", "El correo electrónico es obligatorio").isEmail(),
    check("password", "La contraseña debe ser mayor a 6 caracteres").isLength({ min: 6 }),
    fieldValidator,
  ],
  registerUser
);

router.get("/renew", checkJwt, renewToken);

module.exports = router;
