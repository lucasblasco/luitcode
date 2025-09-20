const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const { checkJwt } = require("../middlewares/checkJwt");
const { fieldValidator } = require("../middlewares/field-validator");
const { getAllCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer } = require("../controllers/customers");

router.use(checkJwt);

router.get("/", getAllCustomers);
router.get("/:id", getCustomer);
router.post(
  "/",
  [
    check("businessName", "La razón social es obligatoria").not().isEmpty(),
    check("sti", "El CUIT es obligatorio").not().isEmpty(),
    check("email", "El correo electrónico tiene un formato no válido").isEmail(),
    fieldValidator,
  ],
  createCustomer
);
router.put(
  "/:id",
  [
    check("businessName", "La razón social es obligatoria").not().isEmpty(),
    check("sti", "El CUIT es obligatorio").not().isEmpty(),
    check("email", "El correo electrónico tiene un formato no válido").isEmail(),
    fieldValidator,
  ],
  updateCustomer
);
router.delete("/:id", deleteCustomer);

module.exports = router;
