const userRepository = require('../repositories/userRepository');

async function buscarUsuario(id) {
  const usuario = await userRepository.buscarPorId(id);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }
  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    saldo: parseFloat(usuario.saldo),
  };
}

async function buscarDashboard(id) {
  const usuario = await userRepository.buscarPorId(id);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  const stats = await userRepository.buscarDashboard(id);
  return {
    totalJogos: parseInt(stats.totalJogos),
    vitorias: parseInt(stats.vitorias),
    derrotas: parseInt(stats.derrotas),
    valorGanho: parseFloat(stats.valorGanho),
    valorPerdido: parseFloat(stats.valorPerdido),
  };
}

async function atualizarSaldo(id, saldo) {
  if (saldo === undefined || saldo === null) {
    throw new Error('O saldo é obrigatório.');
  }

  if (saldo < 0) {
    throw new Error('Não é permitido cadastrar saldo negativo.');
  }

  const saldoFormatado = parseFloat(saldo.toFixed(2));

  const usuario = await userRepository.buscarPorId(id);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  const atualizado = await userRepository.atualizarSaldo(id, saldoFormatado);
  return {
    id: atualizado.id,
    nome: atualizado.nome,
    email: atualizado.email,
    saldo: parseFloat(atualizado.saldo),
  };
}

async function deletarUsuario(id) {
  const usuario = await userRepository.buscarPorId(id);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  await userRepository.deletarUsuario(id);
  return { mensagem: 'Usuário excluído com sucesso.' };
}

module.exports = { buscarUsuario, buscarDashboard, atualizarSaldo, deletarUsuario };
