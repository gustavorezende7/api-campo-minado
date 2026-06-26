const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/dashboard', userController.buscarDashboard);
router.get('/:id', userController.buscarUsuario);
router.put('/:id', userController.atualizarSaldo);
router.delete('/:id', userController.deletarUsuario);

module.exports = router;
