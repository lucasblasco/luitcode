const { response } = require("express");
const { CreateUser } = require("../services/auth/userCreator");
const { LoginUser } = require("../services/auth/userLogin");
const { RenewToken } = require("../services/auth/renewToken");

const registerUser = async (req, res = response) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    const jsonResponse = await CreateUser(firstName, lastName, email, password);
    const status = jsonResponse.ok ? 201 : 400;
    res.status(status).json(jsonResponse);
  } catch (error) {
    res.status(500).json({
      ok: false,
      errors: "Disculpe, ha ocurrido un error",
    });
  }
};

const loginUser = async (req, res = response) => {
  const { email, password } = req.body;

  try {
    const jsonResponse = await LoginUser(email, password);
    const status = jsonResponse.ok ? 200 : 400;
    res.status(status).json(jsonResponse);
  } catch (error) {
    res.status(500).json({
      ok: false,
      errors: "Disculpe, ha ocurrido un error",
    });
  }
};

const renewToken = async (req, res = response) => {
  try {
    const jsonResponse = await RenewToken(req.uid, req.firstName, req.lastName);
    const status = jsonResponse.ok ? 200 : 400;
    res.status(status).json(jsonResponse);
  } catch (error) {
    res.status(500).json({
      ok: false,
      errors: "Disculpe, ha ocurrido un error",
    });
  }
};

module.exports = { registerUser, loginUser, renewToken };
