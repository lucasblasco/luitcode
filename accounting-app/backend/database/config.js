const mongoose = require("mongoose");

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.DB_CNN);

    console.log("db online");
  } catch (error) {
    console.log(error);
    throw new Error("Ocurrió un error al intentar conectar con la base de datos");
  }
};

module.exports = { dbConnection };
