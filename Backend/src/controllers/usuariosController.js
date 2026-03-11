const usuariosService = require("../services/usuariosService");

exports.listarUsuarios = (req, res) => {
  usuariosService.listar((err, results) => {
    if (err) {
      return res.status(500).send("Erro no servidor");
    }
    res.json(results);
  });
};

exports.criarUsuario = (req, res) => {
  const dados = req.body;
  usuariosService.criar(dados, (err, result) => {
    if (err) {
      return res.status(500).send("Erro ao criar usuario");
    }

    res.json(result);
  });
};

exports.atualizarUsuario = (req, res) => {
  const id = req.params.id;
  const dados = req.body;

  usuariosService.atualizar(id, dados, (err, result) => {
    if (err) {
      return err.status(500).send("Erro ao atualizar usuario");
    }
    res.json(result);
  });
};

exports.deletarUsuario = (req, res) => {
  const id = req.params.id;
  usuariosService.deletar(id, (err, result) => {
    if (err) {
      return res.status(500).send("Erro ao deletar usuario");
    }
    res.json(result);
  });
};
