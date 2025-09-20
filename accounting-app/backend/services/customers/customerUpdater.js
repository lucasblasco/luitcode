const Customer = require("../../models/Customer");
const { customerFinder } = require("./customerFinder");

const customerUpdater = async (id, customer) => {
  const existingCustomer = await customerFinder(id);

  const customerUpdated = await Customer.findByIdAndUpdate(id, customer, { new: true });

  return {
    ok: true,
    customer: customerUpdated,
  };
};

module.exports = { customerUpdater };
