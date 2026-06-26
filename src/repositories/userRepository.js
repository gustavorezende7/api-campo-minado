const pool = require('../config/database');

async function criarUsuario({ nome, email, dataNascimento, senha }) {
  const result = await pool.query(
    `INSERT INTO usuarios (nome, email, data_nascimento, senha)
     VALUES ($1, $2, $3, $4)
     RETURNING id, nome, email, data_nascimento`,
    [nome, email, dataNascimento, senha]
  );
  return result.rows[0];
}

async function buscarPorEmail(email) {
  const result = await pool.query(
    'SELECT * FROM usuarios WHERE email = $1',
    [email]
  );
  return result.rows[0];
}

async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT id, nome, email, data_nascimento, saldo, senha FROM usuarios WHERE id = $1',
    [id]
  );
  return result.rows[0];
}

async function atualizarSenha(id, novaSenha) {
  const result = await pool.query(
    'UPDATE usuarios SET senha = $1 WHERE id = $2 RETURNING id',
    [novaSenha, id]
  );
  return result.rows[0];
}

async function atualizarSaldo(id, saldo) {
  const result = await pool.query(
    'UPDATE usuarios SET saldo = $1 WHERE id = $2 RETURNING id, nome, email, saldo',
    [saldo, id]
  );
  return result.rows[0];
}

async function deletarUsuario(id) {
  const result = await pool.query(
    'DELETE FROM usuarios WHERE id = $1 RETURNING id',
    [id]
  );
  return result.rows[0];
}

async function buscarDashboard(id) {
  const result = await pool.query(
    `SELECT
       COUNT(*) AS "totalJogos",
       COUNT(*) FILTER (WHERE status = 'GANHO') AS "vitorias",
       COUNT(*) FILTER (WHERE status = 'PERDIDO') AS "derrotas",
       COALESCE(SUM(premio_atual) FILTER (WHERE status = 'GANHO'), 0) AS "valorGanho",
       COALESCE(SUM(valor_aposta) FILTER (WHERE status = 'PERDIDO'), 0) AS "valorPerdido"
     FROM jogos
     WHERE id_usuario = $1`,
    [id]
  );
  return result.rows[0];
}

module.exports = {
  criarUsuario,
  buscarPorEmail,
  buscarPorId,
  atualizarSenha,
  atualizarSaldo,
  deletarUsuario,
  buscarDashboard,
};
