const express = require('express');
const router = express.Router();
const parkingService = require('../services/parking.service');

router.post('/login', parkingService.login);
router.post('/register-user', parkingService.registerUser);

router.post('/registrar-vehiculo', parkingService.createVehicle);

router.post('/registrar-ingreso', parkingService.registerEntry);
router.post('/buscar-vehiculo', parkingService.findVehicleForExit);
router.post('/registrar-salida', parkingService.processExit);

router.get('/cupos', parkingService.getSpots);

router.post('/asignar-servicio', parkingService.addServiceToRecord);

router.get('/historial', parkingService.getHistory);

module.exports = router;