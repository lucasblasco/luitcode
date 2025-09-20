const Voucher = require("../../models/Voucher");
const { fileParser } = require("../../helpers/file-parser");
const { isSubtractVoucher } = require("../../helpers/isSubtractVoucher");

const voucherUploader = async (file, customerId) => {
  let vouchersFile = fileParser(file);
  vouchersFile = addProperties(vouchersFile, customerId);
  const vouchers = vouchersFile.map((voucher) => new Voucher(voucher));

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
    throw new Error("Ocurrió un problema");
  }
};

const addProperties = (vouchers, customerId) => {
  return vouchers.map((voucher) => ({
    ...voucher,
    dueDatetime: Date(voucher.dueDatetime),
    total: isSubtractVoucher(voucher.type) ? voucher.total * -1 : voucher.total,
    customer: {
      _id: String(customerId),
    },
  }));
};

module.exports = { voucherUploader };
