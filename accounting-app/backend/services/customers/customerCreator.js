const Customer = require("../../models/Customer");

const customerCreator = async (customerRequest) => {
  const customer = new Customer(customerRequest);

  const response = await customer.save();
  return {
    ok: true,
    customer: response,
  };
};

module.exports = { customerCreator };
