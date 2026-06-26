const pool = require('../config/database');

async function criarJogo({ idUsuario, valorAposta, tabuleiro }) {
  const result = await pool.query(
    `INSERT INTO jogos (id_usuario, valor_aposta, tabuleiro, status, posicoes_reveladas, diamantes_encontrados, premio_atual)
     VALUES ($1, $2, $3, 'EM_ANDAMENTO', '[]', 0, 0)
     RETURNING id`,
    [idUsuario, valorAposta, JSON.stringify(tabuleiro)]
  );
  return result.rows[0];
}

async function buscarJogoPorId(gameId) {
  const result = await pool.query(
    'SELECT * FROM jogos WHERE id = $1',
    [gameId]
  );
  return result.rows[0];
}

async function buscarJogoEmAndamento(idUsuario) {
  const result = await pool.query(
    `SELECT id FROM jogos WHERE id_usuario = $1 AND status = 'EM_ANDAMENTO'`,
    [idUsuario]
  );
  return result.rows[0];
}

async function atualizarJogo({ gameId, posicoesReveladas, diamantesEncontrados, premioAtual, status }) {
  const result = await pool.query(
    `UPDATE jogos
     SET posicoes_reveladas = $1,
         diamantes_encontrados = $2,
         premio_atual = $3,
         status = $4,
         data_atualizacao = CURRENT_TIMESTAMP
     WHERE id = $5
     RETURNING *`,
    [JSON.stringify(posicoesReveladas), diamantesEncontrados, premioAtual, status, gameId]
  );
  return result.rows[0];
}

module.exports = {
  criarJogo,
  buscarJogoPorId,
  buscarJogoEmAndamento,
  atualizarJogo,
};
