const File = require("../../models/File");
const { voucherRemover } = require("../vouchers/vocuherRemover");
const { fileFinder } = require("./fileFinder");

const fileRemover = async (id) => {
  const existingFile = await fileFinder(id);

  if (!existingFile.ok) {
    return existingFile;
  }

  await voucherRemover(id);

  await File.findByIdAndDelete(id);

  return {
    ok: true,
  };
};

module.exports = { fileRemover };
