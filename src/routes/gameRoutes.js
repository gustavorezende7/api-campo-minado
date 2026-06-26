const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');

router.post('/start', gameController.iniciarJogo);
router.post('/:gameId/reveal', gameController.revelarPosicao);
router.post('/:gameId/cashout', gameController.cashout);

module.exports = router;
