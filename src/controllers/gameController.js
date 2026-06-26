const gameService = require('../services/gameService');

async function iniciarJogo(req, res) {
  try {
    const { idUser, valorAposta } = req.body;
    const resultado = await gameService.iniciarJogo({ idUser, valorAposta });
    return res.status(201).json(resultado);
  } catch (error) {
    return res.status(400).json({ erro: error.message });
  }
}

async function revelarPosicao(req, res) {
  try {
    const { gameId } = req.params;
    const { linha, coluna } = req.body;
    const resultado = await gameService.revelarPosicao({ gameId: parseInt(gameId), linha, coluna });
    return res.status(200).json(resultado);
  } catch (error) {
    return res.status(400).json({ erro: error.message });
  }
}

async function cashout(req, res) {
  try {
    const { gameId } = req.params;
    const resultado = await gameService.cashout(parseInt(gameId));
    return res.status(200).json(resultado);
  } catch (error) {
    return res.status(400).json({ erro: error.message });
  }
}

module.exports = { iniciarJogo, revelarPosicao, cashout };
