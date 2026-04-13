/**
 * Lógica del Módulo de Cabañas (Frontend)
 * Incluye: modal, buscador, paginación, ver imagen
 */

import {
    emptyStateCabanas,
    emptyStateBusqueda,
    tableCabanasStart,
    rowCabana,
    tableCabanasEnd,
    tableHabitacionesStart,
    rowHabitacion,
    tableHabitacionesEnd,
    emptyStateHabitaciones,
    errorMessage
} from './templates/templates.cabanas.js';

const API_BASE = (() => {
    if (window.location.protocol.startsWith('http') && window.location.port === '3000') {
        return `${window.location.origin}/api`;
    }
    return 'http://127.0.0.1:3000/api';
})();

console.log('🧩 Cabañas - API_BASE:', API_BASE, 'window.location.href:', window.location.href);

// ── Estado local ──
let todasLasCabanas = [];
let cabanasFiltradas = [];
let paginaActual = 1;
const POR_PAGINA = 8;
const panelsAbiertos = new Set();

// ============================================
// MODAL FORMULARIO
// ============================================
function abrirModalCabana() {
    const modal = document.getElementById('modal-cabanas');
    if (modal) modal.classList.add('activo');
}

function cerrarModalCabana() {
    const modal = document.getElementById('modal-cabanas');
    if (modal) modal.classList.remove('activo');
    limpiarFormularioCabana();
}

function limpiarFormularioCabana() {
    document.getElementById('form-cabanas')?.reset();
    const idField = document.getElementById('cabana-id');
    if (idField) idField.value = '';
    const titleField = document.getElementById('cabanas-form-title');
    if (titleField) titleField.textContent = '➕ Nueva Cabaña';
}

// ============================================
// MODAL VER IMAGEN
// ============================================
function abrirVerCabana(datos) {
    const modal = document.getElementById('modal-ver-cabana');
    if (!modal) return;

    document.getElementById('ver-cabana-titulo').textContent = `🏕️ ${datos.nombre}`;
    document.getElementById('ver-cabana-descripcion').textContent = datos.descripcion || 'Sin descripción';
    document.getElementById('ver-cabana-capacidad').textContent = `👥 Capacidad: ${datos.capacidad} personas`;
    document.getElementById('ver-cabana-precio').textContent = `💰 $${Number(datos.precio).toLocaleString('es-CO')} / noche`;
    document.getElementById('ver-cabana-estado').textContent = datos.estado === '1' || datos.estado === 1 ? '✅ Disponible' : '❌ No disponible';

    const img = document.getElementById('ver-cabana-imagen');
    if (datos.imagen && datos.imagen.trim() !== '') {
        img.src = datos.imagen;
        img.style.display = 'block';
    } else {
        img.src = '';
        img.style.display = 'none';
        img.insertAdjacentHTML('afterend', '<p class="sin-imagen">📷 Sin imagen registrada</p>');
    }

    modal.classList.add('activo');
}

function cerrarVerCabana() {
    const modal = document.getElementById('modal-ver-cabana');
    if (modal) modal.classList.remove('activo');
    // Limpiar mensaje sin imagen si existe
    document.querySelectorAll('.sin-imagen').forEach(el => el.remove());
}

// ============================================
// LISTAR CABAÑAS
// ============================================
export async function listarCabanas() {
    try {
        const res = await fetch(`${API_BASE}/cabanas`);
        if (!res.ok) throw new Error(`Error ${res.status}`);
        todasLasCabanas = await res.json();
        cabanasFiltradas = [...todasLasCabanas];
        paginaActual = 1;
        renderTablaCabanas();
        renderPaginacion();
        bindBuscadorCabanas();
        bindModalCabanas();
    } catch (err) {
        console.error('Error al listar cabañas:', err);
        const container = document.getElementById('lista-cabanas');
        if (container) container.innerHTML = errorMessage('Error de conexión al cargar cabañas');
    }
}

// ============================================
// RENDER TABLA
// ============================================
function renderTablaCabanas() {
    const container = document.getElementById('lista-cabanas');
    if (!container) return;

    if (cabanasFiltradas.length === 0) {
        const hayBusqueda = (document.getElementById('buscador-cabanas')?.value || '').trim() !== '';
        container.innerHTML = hayBusqueda ? emptyStateBusqueda() : emptyStateCabanas();
        document.getElementById('paginacion-cabanas').innerHTML = '';
        return;
    }

    const inicio = (paginaActual - 1) * POR_PAGINA;
    const fin = inicio + POR_PAGINA;
    const pagina = cabanasFiltradas.slice(inicio, fin);

    let html = tableCabanasStart();
    pagina.forEach(c => { html += rowCabana(c); });
    html += tableCabanasEnd();
    container.innerHTML = html;

    bindCabanasEvents();
}

// ============================================
// PAGINACIÓN
// ============================================
function renderPaginacion() {
    const totalPaginas = Math.ceil(cabanasFiltradas.length / POR_PAGINA);
    const contenedor = document.getElementById('paginacion-cabanas');
    if (!contenedor) return;

    if (totalPaginas <= 1) {
        contenedor.innerHTML = '';
        return;
    }

    let html = '';
    html += `<button class="pag-btn" ${paginaActual === 1 ? 'disabled' : ''} data-pag="${paginaActual - 1}">‹ Anterior</button>`;
    for (let i = 1; i <= totalPaginas; i++) {
        html += `<button class="pag-btn ${i === paginaActual ? 'pag-activa' : ''}" data-pag="${i}">${i}</button>`;
    }
    html += `<button class="pag-btn" ${paginaActual === totalPaginas ? 'disabled' : ''} data-pag="${paginaActual + 1}">Siguiente ›</button>`;
    contenedor.innerHTML = html;

    contenedor.querySelectorAll('.pag-btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => {
            paginaActual = parseInt(btn.dataset.pag);
            renderTablaCabanas();
            renderPaginacion();
        });
    });
}

// ============================================
// BUSCADOR
// ============================================
function bindBuscadorCabanas() {
    const input = document.getElementById('buscador-cabanas');
    if (!input) return;
    input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        cabanasFiltradas = todasLasCabanas.filter(c =>
            (c.NombreCabana || '').toLowerCase().includes(q) ||
            (c.Descripcion || '').toLowerCase().includes(q)
        );
        paginaActual = 1;
        renderTablaCabanas();
        renderPaginacion();
    });
}

// ============================================
// BIND MODAL (abrir / cerrar)
// ============================================
function bindModalCabanas() {
    const btnNuevo = document.getElementById('btnNuevaCabana');
    if (btnNuevo) {
        btnNuevo.addEventListener('click', () => {
            limpiarFormularioCabana();
            abrirModalCabana();
        });
    }

    const btnCerrar = document.getElementById('btnCerrarModalCabana');
    if (btnCerrar) btnCerrar.addEventListener('click', cerrarModalCabana);

    const btnLimpiar = document.getElementById('btnLimpiarCabana');
    if (btnLimpiar) btnLimpiar.addEventListener('click', cerrarModalCabana);

    const overlayCabana = document.getElementById('modal-cabanas');
    if (overlayCabana) {
        overlayCabana.addEventListener('click', (e) => {
            if (e.target === overlayCabana) cerrarModalCabana();
        });
    }

    const btnCerrarVer = document.getElementById('btnCerrarVerCabana');
    if (btnCerrarVer) btnCerrarVer.addEventListener('click', cerrarVerCabana);

    const overlayVer = document.getElementById('modal-ver-cabana');
    if (overlayVer) {
        overlayVer.addEventListener('click', (e) => {
            if (e.target === overlayVer) cerrarVerCabana();
        });
    }
}

// ============================================
// BIND EVENTOS TABLA
// ============================================
function bindCabanasEvents() {
    document.querySelectorAll('.ver-cabana-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            abrirVerCabana({
                nombre: btn.dataset.nombre,
                descripcion: btn.dataset.descripcion,
                capacidad: btn.dataset.capacidad,
                precio: btn.dataset.precio,
                estado: btn.dataset.estado,
                imagen: btn.dataset.imagen
            });
        });
    });

    document.querySelectorAll('.ver-habitaciones-btn').forEach(btn => {
        btn.addEventListener('click', () => toggleHabitaciones(btn.dataset.id));
    });

    document.querySelectorAll('.edit-cabana-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            prepararEdicionCabana(
                btn.dataset.id,
                btn.dataset.nombrecabana,
                btn.dataset.descripcion,
                btn.dataset.capacidadpersonas,
                btn.dataset.precionoche,
                btn.dataset.estado,
                btn.dataset.imagen
            );
        });
    });

    document.querySelectorAll('.delete-cabana-btn').forEach(btn => {
        btn.addEventListener('click', () => eliminarCabana(btn.dataset.id));
    });
}

// ============================================
// TOGGLE HABITACIONES
// ============================================
export async function toggleHabitaciones(idCabana) {
    const row = document.getElementById(`habitaciones-row-${idCabana}`);
    const listaDiv = document.getElementById(`habitaciones-lista-${idCabana}`);
    const btn = document.querySelector(`.ver-habitaciones-btn[data-id="${idCabana}"]`);

    if (!row || !listaDiv || !btn) return;

    if (panelsAbiertos.has(idCabana)) {
        row.style.display = 'none';
        panelsAbiertos.delete(idCabana);
        btn.textContent = '🛏️ Habitaciones';
        return;
    }

    row.style.display = 'table-row';
    panelsAbiertos.add(idCabana);
    btn.textContent = '🔼 Ocultar';

    try {
        const res = await fetch(`${API_BASE}/cabanas/${idCabana}/habitaciones`);
        if (!res.ok) throw new Error('Error al obtener habitaciones');
        const habitaciones = await res.json();

        if (habitaciones.length === 0) {
            listaDiv.innerHTML = emptyStateHabitaciones();
            return;
        }

        let tablaHab = tableHabitacionesStart();
        habitaciones.forEach(h => { tablaHab += rowHabitacion(h); });
        tablaHab += tableHabitacionesEnd();
        listaDiv.innerHTML = tablaHab;
    } catch (err) {
        console.error('Error cargando habitaciones:', err);
        listaDiv.innerHTML = errorMessage('Error al cargar habitaciones');
    }
}

// ============================================
// PREPARAR EDICIÓN
// ============================================
export function prepararEdicionCabana(id, nombreCabana, descripcion, capacidadPersonas, precioNoche, estado, imagen) {
    const fields = {
        'cabana-id': id,
        'nombreCabana': nombreCabana,
        'descripcionCabana': descripcion,
        'capacidadPersonas': capacidadPersonas,
        'precioNoche': precioNoche,
        'imagenCabana': imagen || ''
    };

    Object.entries(fields).forEach(([fieldId, value]) => {
        const el = document.getElementById(fieldId);
        if (el) el.value = value;
    });

    const estadoField = document.getElementById('estadoCabana');
    if (estadoField) estadoField.value = estado;

    const titleField = document.getElementById('cabanas-form-title');
    if (titleField) titleField.textContent = '✏️ Editar Cabaña';

    abrirModalCabana();
}

// ============================================
// CREAR CABAÑA
// ============================================
export async function crearCabana(NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado, ImagenUrl) {
    const res = await fetch(`${API_BASE}/cabanas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado, ImagenUrl })
    });
    if (!res.ok) throw new Error('Error al crear cabaña: ' + res.status);
    return res;
}

// ============================================
// EDITAR CABAÑA
// ============================================
export async function editarCabana(id, NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado, ImagenUrl) {
    if (!id || id === '') throw new Error('ID de cabaña inválido');
    const res = await fetch(`${API_BASE}/cabanas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado, ImagenUrl })
    });
    if (!res.ok) throw new Error('Error al actualizar cabaña: ' + res.status);
    return res;
}

// ============================================
// ELIMINAR CABAÑA
// ============================================
export async function eliminarCabana(id) {
    if (confirm('¿Estás seguro de que deseas eliminar esta cabaña?')) {
        try {
            await fetch(`${API_BASE}/cabanas/${id}`, { method: 'DELETE' });
            await listarCabanas();
        } catch (err) {
            console.error('Error al eliminar:', err);
            alert('❌ Error al eliminar la cabaña');
        }
    }
}