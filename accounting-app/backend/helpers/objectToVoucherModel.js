const Voucher = require("../models/Voucher");

export const objectToVoucherModel = (voucherArray) => {
  return voucherArray.map((voucher) => new Voucher(voucher));
};
