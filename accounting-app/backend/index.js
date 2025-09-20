const express = require("express");
var cors = require("cors");
require("dotenv").config();
const { dbConnection } = require("./database/config");

//creo el servidor de express
const app = express();

//base de datos
dbConnection();

app.use(cors());

//especifico mi directorio publico
app.use(express.static("public"));

//leer y parsear el body de las request
app.use(express.json());

//rutas de la API
app.use("/api/auth", require("./routes/auth"));
app.use("/api/files", require("./routes/files"));
app.use("/api/customers", require("./routes/customers"));
app.use("/api/vouchers", require("./routes/vouchers"));

//levanto el servidor
app.listen(process.env.PORT, () => {
  console.log(`corriendo en ${process.env.PORT}`);
});
