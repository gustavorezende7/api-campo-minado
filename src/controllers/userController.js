const userService = require('../services/userService');

async function buscarUsuario(req, res) {
  try {
    const { id } = req.params;
    const usuario = await userService.buscarUsuario(parseInt(id));
    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(404).json({ erro: error.message });
  }
}

async function buscarDashboard(req, res) {
  try {
    const { id } = req.query;
    if (!id) {
      return res.status(400).json({ erro: 'O ID do usuário é obrigatório.' });
    }
    const dashboard = await userService.buscarDashboard(parseInt(id));
    return res.status(200).json(dashboard);
  } catch (error) {
    return res.status(404).json({ erro: error.message });
  }
}

async function atualizarSaldo(req, res) {
  try {
    const { id } = req.params;
    const { saldo } = req.body;
    const usuario = await userService.atualizarSaldo(parseInt(id), saldo);
    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(400).json({ erro: error.message });
  }
}

async function deletarUsuario(req, res) {
  try {
    const { id } = req.params;
    const resultado = await userService.deletarUsuario(parseInt(id));
    return res.status(200).json(resultado);
  } catch (error) {
    return res.status(404).json({ erro: error.message });
  }
}

module.exports = { buscarUsuario, buscarDashboard, atualizarSaldo, deletarUsuario };
