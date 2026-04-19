// main.js - Park Easy Professional Edition (English Identifiers)
const API_URL = 'http://localhost:3000/api';

let selectedVehicleType = 'carro';
let foundVehicle = null;

// ================= SCREENS (HTML) =================

const HomeHTML = `
<div class="screen">
  <div class="header">
    <div></div>
    <div class="logo">Park<span>Easy</span></div>
    <div class="menu-btn"><img src="Images/home.png" alt="home"></div>
  </div>
  <div style="padding: 20px 0">
    <div class="menu-logo"><img src="Images/Logo.png"></div>
    <h1 class="title title-center">Bienvenido a<br>Park Easy</h1>
    <div class="login-card">
      <div class="input-group">
        <label class="input-label">Usuario</label>
        <input type="text" class="text-field" placeholder="Usuario" id="loginUser">
      </div>
      <div class="input-group">
        <label class="input-label">Contraseña</label>
        <input type="password" class="text-field" placeholder="Contraseña" id="loginPass">
      </div>
      <div class="button">
        <button class="btn btn-primary" onclick="login()">Ingresar</button>
      </div>
      <div class="link" style="text-align: center; margin-top: 10px">
        <a href="#" style="color: #004AA2" onclick="navigateTo('register-user'); return false;">Registrarse</a>
      </div>
    </div>
  </div>
</div>
`;

const UserRegistrationHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('home')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <div style="padding: 20px 0">
    <div class="menu-logo"><img src="Images/Logo.png"></div>
    <h1 class="title title-center">Crear Cuenta<br>Usuario</h1>
    <div class="login-card">
      <div class="input-group">
        <label class="input-label">Nuevo Usuario</label>
        <input type="text" class="text-field" placeholder="Nombre de usuario" id="regNewUser">
      </div>
      <div class="input-group">
        <label class="input-label">Contraseña</label>
        <input type="password" class="text-field" placeholder="Mínimo 4 caracteres" id="regNewPass">
      </div>
      <div class="button">
        <button class="btn btn-primary" onclick="executeUserRegistration()">Crear Cuenta</button>
      </div>
    </div>
  </div>
</div>
`;

const MenuHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('home')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h2 class="section-title">¿Qué deseas hacer?</h2>
  <div class="menu-grid">
    <div class="menu-item" onclick="navigateTo('entry-control')">
      <div class="menu-icon"><img src="Images/entrar.png"></div>
      <div class="menu-text">Control de Ingreso</div>
    </div>
    <div class="menu-item" onclick="navigateTo('exit-control')">
      <div class="menu-icon"><img src="Images/salir.png"></div>
      <div class="menu-text">Control de Salida</div>
    </div>
  </div>

  <h2 class="section-sub">Consulta disponibilidad:</h2>
  <div class="menu-grid">
    <div class="menu-item" onclick="viewAvailability('carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="menu-text">Cupos Carro</div>
    </div>
    <div class="menu-item" onclick="viewAvailability('moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="menu-text">Cupos Moto</div>
    </div>
  </div>

  <div class="menu-grid">
    <div class="menu-item" onclick="navigateTo('history')">
      <div class="menu-icon"><img src="Images/historial.png"></div>
      <div class="menu-text">Historial</div>
    </div>
    <div class="menu-item" onclick="navigateTo('vehicle-registration')">
      <div class="menu-icon" style="background: #e0f2fe; display:flex; align-items:center; justify-content:center; border-radius:12px;">
         <span style="font-size: 24px; color: #0ea5e9">🚗+</span>
      </div>
      <div class="menu-text">Registrar Vehículo</div>
    </div>
  </div>
</div>
`;

const EntryControlHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Control de Ingreso</h1>
  
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-type="carro" onclick="selectVehicle(this, 'carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-type="moto" onclick="selectVehicle(this, 'moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="vehicle-name">Moto</div>
    </div>
  </div>
  
  <div class="input-group" style="padding: 0 24px;">
    <label class="input-label">Número de Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="entryPlate">
  </div>
  
  <div class="button">
    <button class="btn btn-primary" onclick="registerEntry()">Registrar Entrada</button>
  </div>
</div>
`;

const VehicleRegistrationHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 15px">Registro de Vehículo</h1>
  
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-type="carro" onclick="selectVehicle(this, 'carro')">
      <div class="vehicle-icon"><img src="Images/carro.png"></div>
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-type="moto" onclick="selectVehicle(this, 'moto')">
      <div class="vehicle-icon"><img src="Images/moto.png"></div>
      <div class="vehicle-name">Moto</div>
    </div>
  </div>
  
  <div class="login-card" style="margin-top: 10px; padding-bottom: 20px;">
    <div class="input-group">
      <label class="input-label">Número de Placa</label>
      <input type="text" class="text-field" placeholder="Ej: ABC123" id="regPlate">
    </div>
    
    <div style="display: flex; gap: 10px;">
      <div class="input-group" style="flex: 1;">
        <label class="input-label">Marca</label>
        <input type="text" class="text-field" placeholder="Ej: Mazda" id="regBrand">
      </div>
      <div class="input-group" style="flex: 1;">
        <label class="input-label">Modelo</label>
        <input type="text" class="text-field" placeholder="Ej: 2024" id="regModel">
      </div>
    </div>

    <div class="input-group">
      <label class="input-label">Nombre del Propietario</label>
      <input type="text" class="text-field" placeholder="Nombre completo" id="regOwner">
    </div>

    <div class="input-group">
      <label class="input-label">Documento (ID / Cédula)</label>
      <input type="text" class="text-field" placeholder="Número de identificación" id="regDocId">
    </div>

    <div class="button" style="margin-top: 20px; padding: 0;">
      <button class="btn btn-primary" onclick="registerVehicle()">Guardar en Sistema</button>
    </div>
  </div>
</div>
`;

const ExitControlHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  
  <h1 class="title title-center" style="margin-top: 20px">Control de Salida</h1>
  <div class="input-group" style="padding: 0 24px;">
    <label class="input-label">Número de Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="exitPlate">
  </div>
  
  <div class="button">
    <button class="btn btn-primary" onclick="searchVehicleExit()">Buscar Vehículo</button>
  </div>
  
  <div id="exitInfo" style="margin: 20px 24px; display: none;"></div>
  
  <div class="button">
    <button class="btn btn-success" onclick="confirmExit()" style="display: none;" id="btnConfirm">Confirmar y Pagar</button>
  </div>
</div>
`;

const AvailabilityHTML = `
<div class="screen">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title title-center" id="tituloCupos">Disponibilidad</h1>
  <div id="availabilityContent"></div>
  <div class="button">
    <button class="btn btn-secondary" onclick="navigateTo('menu')">Volver</button>
  </div>
</div>
`;

const HistoryHTML = `
<div class="screen screen-white">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')"><img src="Images/flecha.png"></div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title" style="padding: 0 24px; margin-top: 20px">Historial de Actividad</h1>
  <div id="historyList" style="padding-bottom: 30px"></div>
</div>
`;

const SuccessfulExitHTML = `
<div class="screen screen-white">
  <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 40px">
    <div style="font-size: 60px; margin-bottom: 10px">✅</div>
    <h1 class="title title-center">Salida Exitosa</h1>
    <p class="subtitle">Comprobante de pago generado</p>
    
    <div class="card" style="width: 100%; margin: 24px 0; background: #f8fafc; border: 1px solid #e2e8f0;">
      <div class="card-row"><span>Placa:</span><strong id="successPlate">-</strong></div>
      <div class="card-row"><span>Total Cobrado:</span><strong id="successPayment" style="color: #059669; font-size: 1.2em">-</strong></div>
      <div class="card-row"><span>Fecha:</span><span id="successDate" style="font-size: 12px; color: #64748b"></span></div>
    </div>
    
    <button class="btn btn-primary" onclick="navigateTo('menu')">Ir al Menú Principal</button>
  </div>
</div>
`;

// ================= LOGIC & API =================

const screens = {
  'home': HomeHTML,
  'register-user': UserRegistrationHTML,
  'menu': MenuHTML,
  'entry-control': EntryControlHTML,
  'exit-control': ExitControlHTML,
  'vehicle-registration': VehicleRegistrationHTML,
  'history': HistoryHTML,
  'successful-exit': SuccessfulExitHTML,
  'availability': AvailabilityHTML
};

function navigateTo(screenName) {
  if (screens[screenName]) {
    document.getElementById('app').innerHTML = screens[screenName];
    if (screenName === 'history') loadHistory();
  }
}

function selectVehicle(element, type) {
  selectedVehicleType = type;
  document.querySelectorAll('.vehicle-option').forEach(opt => opt.classList.remove('active'));
  element.classList.add('active');
}

// ================= BACKEND CALLS =================

async function login() {
  const user = document.getElementById('loginUser')?.value;
  const pass = document.getElementById('loginPass')?.value;
  if (!user || !pass) return alert("Por favor complete todos los campos");

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password: pass })
    });
    const data = await response.json();
    if (data.success) navigateTo('menu');
    else alert(data.error);
  } catch (e) { alert("Error de servidor"); }
}

async function executeUserRegistration() {
  const user = document.getElementById('regNewUser')?.value;
  const pass = document.getElementById('regNewPass')?.value;
  if (!user || !pass) return alert("Por favor complete todos los campos");

  try {
    const response = await fetch(`${API_URL}/register-user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password: pass })
    });
    const data = await response.json();
    if (data.success) { alert("Usuario creado con éxito"); navigateTo('home'); }
    else alert(data.error);
  } catch (e) { alert("Error al conectar"); }
}

async function registerVehicle() {
  const vehicleData = {
    placa: document.getElementById('regPlate')?.value,
    tipo: selectedVehicleType,
    marca: document.getElementById('regBrand')?.value,
    modelo: document.getElementById('regModel')?.value,
    nombre: document.getElementById('regOwner')?.value,
    identificacion: document.getElementById('regDocId')?.value
  };

  if(!vehicleData.placa || !vehicleData.identificacion) {
    return alert("La placa y el documento de identidad son obligatorios");
  }

  try {
    const response = await fetch(`${API_URL}/registrar-vehiculo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(vehicleData)
    });
    const res = await response.json();
    if (res.success) {
      alert("Vehículo guardado correctamente en el sistema");
      navigateTo('menu');
    } else {
      alert(res.error);
    }
  } catch (e) { alert("Error al registrar en la base de datos"); }
}

async function registerEntry() {
  const placa = document.getElementById('entryPlate')?.value;
  if(!placa) return alert("Ingrese la placa");

  try {
    const response = await fetch(`${API_URL}/registrar-ingreso`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa })
    });
    const data = await response.json();
    if (data.success) { alert("Ingreso registrado correctamente"); navigateTo('menu'); }
    else alert(data.error);
  } catch (e) { alert("Error de conexión"); }
}

async function searchVehicleExit() {
  const placa = document.getElementById('exitPlate')?.value;
  if(!placa) return alert("Ingrese la placa");

  try {
    const response = await fetch(`${API_URL}/buscar-vehiculo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa })
    });
    const data = await response.json();
    if (data.success) {
      foundVehicle = data.vehiculo;
      const infoDiv = document.getElementById('exitInfo');
      infoDiv.style.display = 'block';
      infoDiv.innerHTML = `
        <div class="card" style="border-left: 4px solid #3b82f6; background: #f8fafc;">
          <div class="card-title" style="color: #1e293b; margin-bottom: 10px;">Resumen de Estancia</div>
          <div class="card-row"><span>Placa:</span><strong>${foundVehicle.placa}</strong></div>
          <div class="card-row"><span>Ingreso:</span><span style="color: #64748b">${new Date(foundVehicle.horaIngreso).toLocaleTimeString()}</span></div>
          <hr style="margin: 10px 0; border: 0; border-top: 1px solid #e2e8f0">
          <div class="card-row"><span style="font-weight:bold; color: #1e293b;">Total a pagar:</span><strong style="color:#2563eb; font-size: 1.2em">$${foundVehicle.valorEstimado}</strong></div>
        </div>`;
      document.getElementById('btnConfirm').style.display = 'block';
    } else alert(data.error);
  } catch (e) { alert("Vehículo no encontrado o error de red"); }
}

async function confirmExit() {
  if (!foundVehicle) return;
  const pPlate = foundVehicle.placa;
  const pAmount = foundVehicle.valorEstimado;

  try {
    const response = await fetch(`${API_URL}/registrar-salida`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recordId: foundVehicle.id, totalPay: pAmount })
    });
    const data = await response.json();
    if (data.success) {
      navigateTo('successful-exit');
      setTimeout(() => {
        document.getElementById('successPlate').textContent = pPlate;
        document.getElementById('successPayment').textContent = `$${pAmount}`;
        document.getElementById('successDate').textContent = new Date().toLocaleString();
        foundVehicle = null;
      }, 50);
    }
  } catch (e) { alert("Error procesando pago"); }
}

async function loadHistory() {
  try {
    const response = await fetch(`${API_URL}/historial`);
    const data = await response.json();
    const container = document.getElementById('historyList');
    
    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:20px; color: #64748b;">No hay registros aún.</p>';
        return;
    }
    
    container.innerHTML = data.map(reg => `
      <div class="history-item" style="border-left: 4px solid ${reg.estado === 'active' ? '#f59e0b' : '#10b981'}; margin: 10px 24px; padding: 12px; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center;">
        <div style="flex: 1">
          <div class="history-date" style="font-size: 16px;"><strong>${reg.placa}</strong> • <span style="font-size: 12px; color: #64748b;">${reg.tipo_vehiculo ? reg.tipo_vehiculo.toUpperCase() : 'VEHÍCULO'}</span></div>
          <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Entrada: ${new Date(reg.hora_ingreso).toLocaleString()}</div>
          ${reg.hora_salida ? `<div style="font-size: 12px; color: #64748b;">Salida: ${new Date(reg.hora_salida).toLocaleString()}</div>` : '<div style="font-size: 11px; color: #f59e0b; font-weight: bold; margin-top: 2px;">EN PARQUEADERO</div>'}
        </div>
        <div style="text-align: right">
          <div class="history-amount" style="color: ${reg.estado === 'active' ? '#64748b' : '#059669'}; font-size: 16px; font-weight: bold;">$${reg.valor_pago || 0}</div>
          <div class="badge" style="font-size: 9px; padding: 4px 8px; border-radius: 4px; margin-top: 6px; display: inline-block; background: ${reg.estado === 'active' ? '#fef3c7' : '#d1fae5'}; color: ${reg.estado === 'active' ? '#d97706' : '#059669'};">${reg.estado === 'active' ? 'ACTIVO' : 'FINALIZADO'}</div>
        </div>
      </div>
    `).join('');
  } catch (e) { console.error(e); }
}

async function viewAvailability(type) {
  navigateTo('availability');
  try {
    const response = await fetch(`${API_URL}/cupos`);
    const data = await response.json();
    const slot = data.find(c => c.tipo_vehiculo === type);
    const container = document.getElementById('availabilityContent');
    
    container.innerHTML = `
      <div class="card" style="text-align: center; margin: 40px 24px; padding: 30px 20px; border-top: 4px solid #0ea5e9;">
        <div style="font-size: 14px; color: #64748b; text-transform: uppercase; letter-spacing: 1px; font-weight: bold;">Cupos ${type}</div>
        <div class="stat-number" style="font-size: 72px; color: #1e293b; margin: 15px 0; font-weight: bold;">${slot.total - slot.ocupados}</div>
        <div class="stat-label" style="color: #10b981; font-weight: bold; font-size: 16px;">Espacios Disponibles</div>
        <hr style="margin: 25px 0; border: 0; border-top: 1px solid #e2e8f0">
        <div class="card-row" style="color: #475569;"><span>Capacidad Total:</span><strong>${slot.total}</strong></div>
        <div class="card-row" style="color: #475569;"><span>Vehículos parqueados:</span><strong>${slot.ocupados}</strong></div>
      </div>
    `;
  } catch (e) { alert("Error al cargar cupos"); }
}

document.addEventListener('DOMContentLoaded', () => navigateTo('home'));