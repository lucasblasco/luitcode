const File = require("../../models/File");

const fileSearcher = async (customerId) => {
  let filterCustomer = {};
  if (customerId) {
    filterCustomer = { customer: customerId };
  }

  const files = await File.find(filterCustomer).sort({ registerDate: -1 });
  return {
    ok: true,
    files,
  };
};

module.exports = { fileSearcher };
