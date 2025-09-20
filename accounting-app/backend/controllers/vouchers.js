const { controllerResponse } = require("../helpers/controllerResponse");
const { voucherSearcher } = require("../services/vouchers/voucherSearcher");

const getAllVouchers = async (req, res) => {
  try {
    const { customerId, fromDate, toDate, salePoint } = req.query;
    const jsonResponse = await voucherSearcher(customerId, fromDate, toDate, salePoint);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

module.exports = { getAllVouchers };
