const File = require("../../models/File");
const moment = require("moment");
const { fileParser } = require("../../helpers/file-parser");
const { voucherCreator } = require("../vouchers/voucherCreator");

const fileUploader = async (uploadFile, customerId) => {
  let vouchersInFile = fileParser(uploadFile);

  const fileDoc = {
    name: uploadFile.originalname,
    size: uploadFile.size,
    count: vouchersInFile.length,
    customer: {
      _id: String(customerId),
    },
  };

  const file = new File(fileDoc);

  try {
    await file.save();
    return await voucherCreator(customerId, file.id, vouchersInFile);
  } catch (error) {
    throw error;
  }
};

module.exports = { fileUploader };
