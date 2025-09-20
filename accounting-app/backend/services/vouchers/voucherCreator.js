const Voucher = require("../../models/Voucher");
const { isSubtractVoucher } = require("../../helpers/isSubtractVoucher");

const voucherCreator = async (customerId, fileId, vouchersInFile) => {
  const vouchersFull = addProperties(vouchersInFile, customerId, fileId);
  const vouchers = vouchersFull.map((voucher) => new Voucher(voucher));
  let inserted = 0;
  try {
    for (const voucher of vouchers) {
      const existingVoucher = await Voucher.find({ type: voucher.type, number: voucher.number, customer: voucher.customer });
      if (existingVoucher.length === 0) {
        await voucher.save();
        inserted++;
      }
    }

    return {
      ok: true,
      total: vouchers.length,
      inserted,
    };
  } catch (error) {
    throw error;
  }
};

const addProperties = (vouchers, customerId, fileId) => {
  return vouchers.map((voucher) => ({
    ...voucher,
    dueDatetime: Date(voucher.dueDatetime),
    total: isSubtractVoucher(voucher.type) ? voucher.total * -1 : voucher.total,
    customer: {
      _id: String(customerId),
    },
    file: {
      _id: String(fileId),
    },
  }));
};

module.exports = { voucherCreator };
