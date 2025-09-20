const Customer = require("../../models/Customer");

const customerFinder = async (id) => {
  const customer = await Customer.findById(id);

  if (!customer) {
    return {
      ok: false,
      errors: "El cliente no existe",
    };
  }

  return {
    ok: true,
    customer,
  };
};

module.exports = { customerFinder };
