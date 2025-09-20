const Customer = require("../../models/Customer");

const customerSearcher = async (userId) => {
  let filterUser = {};
  if (userId) {
    filterUser = { user: userId };
  }
  const customers = await Customer.find(filterUser).sort({ businessName: 1 });

  return {
    ok: true,
    customers,
  };
};

module.exports = { customerSearcher };
