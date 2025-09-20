const Customer = require("../../models/Customer");
const { customerFinder } = require("./customerFinder");

const customerRemover = async (id) => {
  const existingCustomer = await customerFinder(id);

  await Customer.findByIdAndDelete(id);

  return {
    ok: true,
  };
};

module.exports = { customerRemover };
