const express = require('express');
const router = express.Router();
 
const cabanaController = require('../controllers/cabanas.controller');
const { validarCabana } = require('../middlewares/validation.middleware');
 
router.get('/cabanas',                          cabanaController.getAllCabanas);
router.get('/cabanas/:IDCabana',                cabanaController.getCabanaById);
router.get('/cabanas/:IDCabana/habitaciones',   cabanaController.getHabitacionesByCabana);
router.post('/cabanas',          validarCabana, cabanaController.createCabana);
router.put('/cabanas/:IDCabana', validarCabana, cabanaController.updateCabana);
router.put('/cabanas/:IDCabana/estado',         cabanaController.updateEstadoCabana);
router.delete('/cabanas/:IDCabana',             cabanaController.deleteCabana);
 
module.exports = router;