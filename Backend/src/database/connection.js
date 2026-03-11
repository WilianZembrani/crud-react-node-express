const mysql = require("mysql2");
require("dotenv").config({ path: "../.env" });

const connetion = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

connetion.connect((err) => {
  if (err) {
    console.log("Erro ao conectar", err);
  } else {
    console.log("Banco conectado");
  }
});

module.exports = connetion;
