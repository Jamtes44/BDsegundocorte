const db = require('../dao/db.dao');

// --- 1. LOGIN ---
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const [rows] = await db.query(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password]
    );

    if (rows.length > 0) {
      res.json({ success: true, user: rows[0].username });
    } else {
      res.status(401).json({ success: false, error: 'Credenciales incorrectas' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- 2. REGISTRAR VEHÍCULO (Entidad Vehicles) ---
const createVehicle = async (req, res) => {
  try {
    const { placa, tipo, marca, nombre } = req.body;
    await db.query(
      'INSERT INTO vehicles (plate, vehicle_type, brand, owner_name) VALUES (?, ?, ?, ?)', 
      [placa, tipo, marca, nombre]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'La placa ya existe o error en los datos' });
  }
};

// --- 3. REGISTRAR INGRESO (Entidad Parking Records) ---
const registerEntry = async (req, res) => {
  try {
    const { placa } = req.body; 

    // Verificar si el vehículo existe (Relación 1:N)
    const [vehicle] = await db.query('SELECT * FROM vehicles WHERE plate = ?', [placa]);
    if (vehicle.length === 0) {
      return res.status(400).json({ success: false, error: 'Vehículo no registrado' });
    }

    // Insertar registro de ingreso
    await db.query(
      'INSERT INTO parking_records (plate_id, status) VALUES (?, "active")', 
      [placa]
    );

    res.json({ success: true, hora: new Date() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- 4. AGREGAR SERVICIO A UN REGISTRO (Relación N:M) ---
const addServiceToRecord = async (req, res) => {
  try {
    const { recordId, serviceId } = req.body;
    // Tabla intermedia record_services
    await db.query(
      'INSERT INTO record_services (record_id, service_id) VALUES (?, ?)', 
      [recordId, serviceId]
    );
    res.json({ success: true, message: 'Servicio asignado correctamente' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Error al asignar servicio' });
  }
};

// --- 5. BUSCAR PARA SALIDA ---
const findVehicleForExit = async (req, res) => {
  try {
    const { placa } = req.body;
    const [rows] = await db.query(
      "SELECT r.*, v.vehicle_type FROM parking_records r JOIN vehicles v ON r.plate_id = v.plate WHERE r.plate_id = ? AND r.status = 'active'",
      [placa]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'No hay registros activos para esta placa' });
    }

    const record = rows[0];
    const diffHours = Math.ceil((new Date() - new Date(record.entry_time)) / (1000 * 60 * 60));
    const rate = record.vehicle_type === 'carro' ? 2000 : 1000;
    
    res.json({
      success: true,
      vehiculo: {
        id: record.record_id,
        placa: record.plate_id,
        horaIngreso: record.entry_time,
        valorEstimado: diffHours * rate
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- 6. PROCESAR SALIDA FINAL ---
const processExit = async (req, res) => {
  try {
    const { recordId, totalPay } = req.body;
    await db.query(
      "UPDATE parking_records SET exit_time = CURRENT_TIMESTAMP, total_pay = ?, status = 'completed' WHERE record_id = ?",
      [totalPay, recordId]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const getSpots = async (req, res) => {
  try {
    // Consultamos cuántos vehículos hay activos por tipo
    const [rows] = await db.query(
      `SELECT vehicle_type, COUNT(*) as ocupados 
       FROM parking_records r 
       JOIN vehicles v ON r.plate_id = v.plate 
       WHERE r.status = 'active' 
       GROUP BY vehicle_type`
    );

    // Definimos los totales (puedes ajustarlos según tu necesidad)
    const totales = { carro: 20, moto: 15 };
    
    const respuesta = [
      { 
        tipo_vehiculo: 'carro', 
        total: totales.carro, 
        ocupados: rows.find(r => r.vehicle_type === 'carro')?.ocupados || 0 
      },
      { 
        tipo_vehiculo: 'moto', 
        total: totales.moto, 
        ocupados: rows.find(r => r.vehicle_type === 'moto')?.ocupados || 0 
      }
    ];

    res.json(respuesta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- 7. HISTORIAL ---
const getHistory = async (req, res) => {
  try {
    // Usamos ALIAS (AS) para que MySQL devuelva los nombres que el frontend ya usa
    const [rows] = await db.query(`
      SELECT 
        r.plate_id AS placa, 
        v.vehicle_type AS tipo_vehiculo, 
        r.entry_time AS hora_ingreso, 
        r.exit_time AS hora_salida, 
        r.total_pay AS valor_pago, 
        r.status AS estado
      FROM parking_records r
      JOIN vehicles v ON r.plate_id = v.plate
      ORDER BY r.entry_time DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const registerUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validamos que los campos no lleguen vacíos
    if (!username || !password) {
      return res.status(400).json({ success: false, error: 'Usuario y contraseña son requeridos' });
    }

    // Insertamos el nuevo usuario
    await db.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, password]
    );

    res.json({ success: true, message: 'Usuario creado exitosamente' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ success: false, error: 'El nombre de usuario ya existe' });
    } else {
      res.status(500).json({ success: false, error: err.message });
    }
  }
};
module.exports = {
  login,
  createVehicle,
  registerEntry,
  addServiceToRecord,
  findVehicleForExit,
  processExit,
  getSpots,
  getHistory,
  registerUser
};