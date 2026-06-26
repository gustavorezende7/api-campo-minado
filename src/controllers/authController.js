const authService = require('../services/authService');

async function registrar(req, res) {
  try {
    const { nome, email, dataNascimento, senha, confirmacaoSenha } = req.body;
    const usuario = await authService.registrar({ nome, email, dataNascimento, senha, confirmacaoSenha });
    return res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso.', usuario });
  } catch (error) {
    return res.status(400).json({ erro: error.message });
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body;
    const usuario = await authService.login({ email, senha });
    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(401).json({ erro: error.message });
  }
}

async function resetarSenha(req, res) {
  try {
    const { id, novaSenha } = req.body;
    const resultado = await authService.resetarSenha({ id, novaSenha });
    return res.status(200).json(resultado);
  } catch (error) {
    return res.status(400).json({ erro: error.message });
  }
}

module.exports = { registrar, login, resetarSenha };
