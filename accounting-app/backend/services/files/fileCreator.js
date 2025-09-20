const File = require("../../models/File");

const fileCreator = async (fileRequest) => {
  const file = new File(fileRequest);

  const response = await file.save();
  return {
    ok: true,
    file: response,
  };
};

module.exports = { fileCreator };
