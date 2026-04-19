const express = require('express');
const router = express.Router();
const parkingService = require('../services/parking.service');

// Auth
router.post('/login', parkingService.login);
router.post('/register-user', parkingService.registerUser);

// Vehículos (Entidad 1)
router.post('/registrar-vehiculo', parkingService.createVehicle);

// Operaciones de Parqueo (Entidad 2 y Relación 1:N)
router.post('/registrar-ingreso', parkingService.registerEntry);
router.post('/buscar-vehiculo', parkingService.findVehicleForExit);
router.post('/registrar-salida', parkingService.processExit);

router.get('/cupos', parkingService.getSpots);

// Servicios Adicionales (Relación N:M)
router.post('/asignar-servicio', parkingService.addServiceToRecord);

// Consultas
router.get('/historial', parkingService.getHistory);

module.exports = router;