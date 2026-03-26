const express = require('express');
const router = express.Router();

const clientesController = require('../controllers/clientes.controller');

router.post('/clientes', clientesController.createCliente);
router.get('/clientes', clientesController.getAllClientes);
router.get('/clientes/:IDCliente', clientesController.getClienteById);
router.put('/clientes/:IDCliente', clientesController.updateCliente);
router.put('/clientes/:IDCliente/estado', clientesController.updateEstadoCliente);
router.delete('/clientes/:IDCliente', clientesController.deleteCliente);

module.exports = router;

