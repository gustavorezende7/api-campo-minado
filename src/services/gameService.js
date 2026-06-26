const gameRepository = require('../repositories/gameRepository');
const userRepository = require('../repositories/userRepository');
const { gerarTabuleiro, calcularPremio } = require('../modules/boardGenerator');

async function iniciarJogo({ idUser, valorAposta }) {
  if (!idUser || !valorAposta) {
    throw new Error('ID do usuário e valor da aposta são obrigatórios.');
  }

  if (valorAposta <= 0) {
    throw new Error('O valor da aposta deve ser maior que zero.');
  }

  const usuario = await userRepository.buscarPorId(idUser);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  if (parseFloat(usuario.saldo) < valorAposta) {
    throw new Error('Saldo insuficiente para realizar a aposta.');
  }

  const jogoEmAndamento = await gameRepository.buscarJogoEmAndamento(idUser);
  if (jogoEmAndamento) {
    throw new Error('Você já possui uma partida em andamento. Conclua-a antes de iniciar uma nova.');
  }

  const novoSaldo = parseFloat(usuario.saldo) - valorAposta;
  await userRepository.atualizarSaldo(idUser, parseFloat(novoSaldo.toFixed(2)));

  const tabuleiro = gerarTabuleiro();

  const jogo = await gameRepository.criarJogo({ idUsuario: idUser, valorAposta, tabuleiro });

  return { gameId: jogo.id };
}

async function revelarPosicao({ gameId, linha, coluna }) {
  if (linha === undefined || coluna === undefined) {
    throw new Error('Linha e coluna são obrigatórias.');
  }

  if (linha < 0 || linha > 4 || coluna < 0 || coluna > 4) {
    throw new Error('Posição inválida. Linha e coluna devem estar entre 0 e 4.');
  }

  const jogo = await gameRepository.buscarJogoPorId(gameId);
  if (!jogo) {
    throw new Error('Jogo não encontrado.');
  }

  if (jogo.status !== 'EM_ANDAMENTO') {
    throw new Error('Este jogo já foi encerrado.');
  }

  const posicoesReveladas = jogo.posicoes_reveladas || [];
  const jaRevelada = posicoesReveladas.some(
    (pos) => pos.linha === linha && pos.coluna === coluna
  );

  if (jaRevelada) {
    throw new Error('Esta posição já foi escolhida. Por favor, escolha outra posição.');
  }

  const tabuleiro = jogo.tabuleiro;
  const resultado = tabuleiro[linha][coluna];

  if (resultado === 'BOMBA') {
    await gameRepository.atualizarJogo({
      gameId,
      posicoesReveladas: [...posicoesReveladas, { linha, coluna }],
      diamantesEncontrados: jogo.diamantes_encontrados,
      premioAtual: 0,
      status: 'PERDIDO',
    });

    return { resultado: 'BOMBA', status: 'PERDIDO' };
  }

  const novosDiamantes = jogo.diamantes_encontrados + 1;
  const premioAtual = calcularPremio(parseFloat(jogo.valor_aposta), novosDiamantes);

  await gameRepository.atualizarJogo({
    gameId,
    posicoesReveladas: [...posicoesReveladas, { linha, coluna }],
    diamantesEncontrados: novosDiamantes,
    premioAtual,
    status: 'EM_ANDAMENTO',
  });

  return {
    resultado: 'DIAMANTE',
    diamantesEncontrados: novosDiamantes,
    premioAtual,
  };
}

async function cashout(gameId) {
  const jogo = await gameRepository.buscarJogoPorId(gameId);
  if (!jogo) {
    throw new Error('Jogo não encontrado.');
  }

  if (jogo.status !== 'EM_ANDAMENTO') {
    throw new Error('Este jogo já foi encerrado.');
  }

  if (jogo.diamantes_encontrados === 0) {
    throw new Error('É necessário revelar ao menos um diamante antes de sacar.');
  }

  const premioFinal = parseFloat(jogo.premio_atual);

  await gameRepository.atualizarJogo({
    gameId,
    posicoesReveladas: jogo.posicoes_reveladas,
    diamantesEncontrados: jogo.diamantes_encontrados,
    premioAtual: premioFinal,
    status: 'GANHO',
  });

  const usuario = await userRepository.buscarPorId(jogo.id_usuario);
  const novoSaldo = parseFloat(usuario.saldo) + premioFinal;
  await userRepository.atualizarSaldo(jogo.id_usuario, parseFloat(novoSaldo.toFixed(2)));

  return {
    mensagem: 'Cashout realizado com sucesso.',
    premioFinal,
    novoSaldo: parseFloat(novoSaldo.toFixed(2)),
  };
}

module.exports = { iniciarJogo, revelarPosicao, cashout };
