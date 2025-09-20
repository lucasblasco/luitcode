const Voucher = require("../../models/Voucher");

const voucherRemover = async (fileId) => {
  await Voucher.deleteMany({ file: fileId });

  return {
    ok: true,
  };
};

module.exports = { voucherRemover };
