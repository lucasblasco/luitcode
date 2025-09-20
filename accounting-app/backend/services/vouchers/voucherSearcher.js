const Voucher = require("../../models/Voucher");

const voucherSearcher = async (customerId, fromDate, toDate, salePoint) => {
  let filters = {};
  if (customerId) {
    filters = { ...filters, customer: customerId };
  }
  if (fromDate && toDate) {
    filters = {
      ...filters,
      registerDate: { $gte: fromDate, $lte: toDate },
    };
  }
  if (salePoint) {
    filters = { ...filters, salePoint: salePoint };
  }
  const vouchers = await Voucher.find(filters).sort({ registerDate: 1 });
  const total = sumTotals(vouchers);

  return {
    ok: true,
    vouchers,
    total,
  };
};

const sumTotals = (vouchers) => {
  return vouchers.reduce((a, b) => a + (b.total || 0), 0);
};

module.exports = { voucherSearcher };
