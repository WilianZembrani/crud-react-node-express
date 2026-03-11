const connection = require("../database/connection");

exports.listar = (callback) => {
  const sql = "SELECT * FROM usuarios";
  connection.query(sql, callback);
};

exports.criar = (dados, callback) => {
  const sql = "INSERT INTO usuarios SET ?";
  connection.query(sql, dados, callback);
};

exports.atualizar = (id, dados, callback) => {
  const sql = "UPDATE usuarios SET ? WHERE id=?";
  connection.query(sql, [dados, id], callback);
};

exports.delete = (id, dados, callback) => {
  const sql = "DELETE FROM usuarios WHERE id = ?";
  connection.query(sql, id, callback);
};
