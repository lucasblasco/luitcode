const File = require("../../models/File");

const fileFinder = async (id) => {
  const file = await File.findById(id);

  if (!file) {
    return {
      ok: false,
      errors: "El archivo no existe",
    };
  }

  return {
    ok: true,
    file,
  };
};

module.exports = { fileFinder };
