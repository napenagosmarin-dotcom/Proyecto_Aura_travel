/**
 * Lógica del Módulo de Clientes (Frontend)
 * Incluye: modal, buscador, paginación, cambio de estado, dirección
 */

import {
    emptyStateClientes,
    emptyStateBusqueda,
    tableClientesStart,
    rowCliente,
    tableClientesEnd,
    errorMessage
} from './templates/templates.clientes.js';

const API_BASE = (() => {
    if (window.location.protocol.startsWith('http')) {
        return `${window.location.origin}/api`;
    }
    return 'http://localhost:3000/api';
})();

console.log('🧩 Cliente - API_BASE:', API_BASE, 'window.location.href:', window.location.href);

// Estado local
let todosLosClientes   = [];
let clientesFiltrados  = [];
let paginaActual       = 1;
const POR_PAGINA       = 8;

// ============================================
// MODAL
// ============================================
function abrirModalCliente() {
    const modal = document.getElementById('modal-clientes');
    if (modal) modal.classList.add('activo');
}

function cerrarModalCliente() {
    const modal = document.getElementById('modal-clientes');
    if (modal) modal.classList.remove('activo');
    limpiarFormularioCliente();
}

function limpiarFormularioCliente() {
    document.getElementById('form-clientes')?.reset();
    const idField = document.getElementById('id');
    if (idField) idField.value = '';
    const titleField = document.getElementById('clientes-form-title');
    if (titleField) titleField.textContent = '➕ Nuevo Cliente';
}

// ============================================
// LISTAR CLIENTES
// ============================================
export async function listarClientes() {
    try {
        const res = await fetch(`${API_BASE}/clientes`);
        if (!res.ok) throw new Error(`Error ${res.status}`);
        todosLosClientes  = await res.json();
        clientesFiltrados = [...todosLosClientes];
        paginaActual      = 1;
        renderTablaClientes();
        renderPaginacion();
        bindBuscadorClientes();
        bindModalClientes();
    } catch (err) {
        console.error('Error al listar clientes:', err);
        const container = document.getElementById('lista');
        if (container) container.innerHTML = errorMessage('Error de conexión al cargar clientes');
    }
}

// ============================================
// RENDER TABLA
// ============================================
function renderTablaClientes() {
    const container = document.getElementById('lista');
    if (!container) return;

    if (clientesFiltrados.length === 0) {
        const hayBusqueda = (document.getElementById('buscador-clientes')?.value || '').trim() !== '';
        container.innerHTML = hayBusqueda ? emptyStateBusqueda() : emptyStateClientes();
        const pag = document.getElementById('paginacion-clientes');
        if (pag) pag.innerHTML = '';
        return;
    }

    const inicio  = (paginaActual - 1) * POR_PAGINA;
    const pagina  = clientesFiltrados.slice(inicio, inicio + POR_PAGINA);

    let html = tableClientesStart();
    pagina.forEach(c => { html += rowCliente(c); });
    html += tableClientesEnd();
    container.innerHTML = html;

    bindClientesEvents();
}

// ============================================
// PAGINACIÓN
// ============================================
function renderPaginacion() {
    const totalPaginas = Math.ceil(clientesFiltrados.length / POR_PAGINA);
    const contenedor   = document.getElementById('paginacion-clientes');
    if (!contenedor) return;

    if (totalPaginas <= 1) { contenedor.innerHTML = ''; return; }

    let html = `<button class="pag-btn" ${paginaActual === 1 ? 'disabled' : ''} data-pag="${paginaActual - 1}">‹ Anterior</button>`;
    for (let i = 1; i <= totalPaginas; i++) {
        html += `<button class="pag-btn ${i === paginaActual ? 'pag-activa' : ''}" data-pag="${i}">${i}</button>`;
    }
    html += `<button class="pag-btn" ${paginaActual === totalPaginas ? 'disabled' : ''} data-pag="${paginaActual + 1}">Siguiente ›</button>`;
    contenedor.innerHTML = html;

    contenedor.querySelectorAll('.pag-btn:not([disabled])').forEach(btn => {
        btn.addEventListener('click', () => {
            paginaActual = parseInt(btn.dataset.pag);
            renderTablaClientes();
            renderPaginacion();
        });
    });
}

// ============================================
// BUSCADOR
// ============================================
function bindBuscadorClientes() {
    const input = document.getElementById('buscador-clientes');
    if (!input) return;
    input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        clientesFiltrados = todosLosClientes.filter(c =>
            (c.Nombre      || '').toLowerCase().includes(q) ||
            (c.Apellido    || '').toLowerCase().includes(q) ||
            (c.NroDocumento|| '').toLowerCase().includes(q) ||
            (c.Correo      || c.Email || '').toLowerCase().includes(q) ||
            (c.Telefono    || '').toLowerCase().includes(q) ||
            (c.Direccion   || '').toLowerCase().includes(q)
        );
        paginaActual = 1;
        renderTablaClientes();
        renderPaginacion();
    });
}

// ============================================
// BIND MODAL (abrir / cerrar)
// ============================================
function bindModalClientes() {
    const btnNuevo = document.getElementById('btnNuevoCliente');
    if (btnNuevo) {
        btnNuevo.addEventListener('click', () => {
            limpiarFormularioCliente();
            abrirModalCliente();
        });
    }

    const btnCerrar = document.getElementById('btnCerrarModalCliente');
    if (btnCerrar) btnCerrar.addEventListener('click', cerrarModalCliente);

    const btnLimpiar = document.getElementById('btnLimpiarCliente');
    if (btnLimpiar) btnLimpiar.addEventListener('click', cerrarModalCliente);

    const overlay = document.getElementById('modal-clientes');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) cerrarModalCliente();
        });
    }
}

// ============================================
// BIND EVENTOS TABLA
// ============================================
function bindClientesEvents() {
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            prepararEdicion(
                btn.dataset.id,
                btn.dataset.nrodocumento,
                btn.dataset.nombre,
                btn.dataset.apellido,
                btn.dataset.direccion,
                btn.dataset.correo,
                btn.dataset.telefono
            );
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => eliminarCliente(btn.dataset.id));
    });

    document.querySelectorAll('.estado-btn').forEach(btn => {
        btn.addEventListener('click', () => cambiarEstadoCliente(btn.dataset.id, btn.dataset.estado));
    });
}

// ============================================
// PREPARAR EDICIÓN
// ============================================
export function prepararEdicion(id, nroDocumento, nombre, apellido, direccion, correo, telefono) {
    const campos = {
        'id':           id,
        'nroDocumento': nroDocumento,
        'nombre':       nombre,
        'apellido':     apellido,
        'direccion':    direccion ?? '',
        'correo':       correo,
        'telefono':     telefono
    };
    Object.entries(campos).forEach(([fieldId, value]) => {
        const el = document.getElementById(fieldId);
        if (el) el.value = value;
    });
    const titleField = document.getElementById('clientes-form-title');
    if (titleField) titleField.textContent = '✏️ Editar Cliente';
    abrirModalCliente();
}

// ============================================
// CAMBIAR ESTADO
// ============================================
export async function cambiarEstadoCliente(id, nuevoEstado) {
    try {
        const res = await fetch(`${API_BASE}/clientes/${id}/estado`, {
            method:  'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ Estado: parseInt(nuevoEstado) })
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || `Error ${res.status}`);
        }
        await listarClientes();
    } catch (err) {
        console.error('Error al cambiar estado:', err);
        alert('❌ Error al cambiar el estado del cliente: ' + err.message);
    }
}

// ============================================
// CREAR CLIENTE
// ============================================
export async function crearCliente(NroDocumento, Nombre, Apellido, Direccion, Correo, Telefono) {
    const res = await fetch(`${API_BASE}/clientes`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ NroDocumento, Nombre, Apellido, Direccion, Correo, Telefono })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || data.error || `Error ${res.status}`);
    return data;
}

// ============================================
// EDITAR CLIENTE
// ============================================
export async function editarCliente(id, NroDocumento, Nombre, Apellido, Direccion, Correo, Telefono) {
    if (!id || id === '') throw new Error('ID de cliente inválido');
    const res = await fetch(`${API_BASE}/clientes/${id}`, {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ NroDocumento, Nombre, Apellido, Direccion, Correo, Telefono })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || data.error || `Error ${res.status}`);
    return data;
}

// ============================================
// ELIMINAR CLIENTE
// ============================================
export async function eliminarCliente(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
        try {
            await fetch(`${API_BASE}/clientes/${id}`, { method: 'DELETE' });
            await listarClientes();
        } catch (err) {
            console.error('Error al eliminar:', err);
            alert('❌ Error al eliminar el cliente');
        }
    }
}
