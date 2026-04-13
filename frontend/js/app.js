import { listarClientes, prepararEdicion, eliminarCliente, crearCliente, editarCliente, cambiarEstadoCliente } from './function.clientes.js';
import { listarCabanas, prepararEdicionCabana, eliminarCabana, crearCabana, editarCabana } from './function.cabanas.js';

window.mostrarSeccion        = mostrarSeccion;
window.toggleSidebar         = toggleSidebar;
window.closeSidebar          = closeSidebar;
window.listarClientes        = listarClientes;
window.listarCabanas         = listarCabanas;
window.eliminarCliente       = eliminarCliente;
window.eliminarCabana        = eliminarCabana;
window.prepararEdicion       = prepararEdicion;
window.prepararEdicionCabana = prepararEdicionCabana;
window.cambiarEstadoCliente  = cambiarEstadoCliente;

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
let seccionActual   = 'clientes';
// ✅ El sidebar arranca abierto en escritorio
let sidebarAbierto  = window.innerWidth > 1050;

async function cargarPagina(pagina) {
    try {
        const response = await fetch(`pages/${pagina}.html`);
        if (!response.ok) throw new Error('Error al cargar la página');
        document.getElementById('content-container').innerHTML = await response.text();
        attachFormSubmitListeners();
    } catch (error) {
        console.error('Error cargando la página:', error);
        document.getElementById('content-container').innerHTML = `
            <div class="error-message"><h3>❌ Error al cargar la página</h3><p>${error.message}</p></div>`;
    }
}

function setActiveTab(target) {
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('activo'));
    if (target) target.classList.add('activo');
}

async function mostrarSeccion(event, seccion) {
    setActiveTab(event.currentTarget);
    await cargarPagina(seccion);
    seccionActual = seccion;
    // ✅ Solo cierra en móvil al cambiar sección, nunca en escritorio
    if (window.innerWidth <= 900) aplicarEstadoSidebar(false);
    if (seccion === 'clientes') listarClientes();
    else if (seccion === 'cabanas') listarCabanas();
}

// ✅ Toggle SOLO al presionar el botón — nunca automático
function toggleSidebar() {
    aplicarEstadoSidebar(!sidebarAbierto);
}

function aplicarEstadoSidebar(abrir) {
    sidebarAbierto = abrir;
    if (abrir) {
        sidebar.classList.remove('closed');
        sidebar.classList.add('open');
        // Overlay solo en móvil
        if (window.innerWidth <= 1050) overlay.classList.add('active');
    } else {
        sidebar.classList.remove('open');
        sidebar.classList.add('closed');
        overlay.classList.remove('active');
    }
    // Ajustar margen del contenido en escritorio
    const mainContent = document.getElementById('mainContent');
    if (mainContent) {
        if (abrir && window.innerWidth > 1050) {
            mainContent.style.marginLeft = '230px';
        } else {
            mainContent.style.marginLeft = '0';
        }
    }
}

function closeSidebar() {
    aplicarEstadoSidebar(false);
}

// ✅ Al redimensionar: solo quita el overlay si pasamos a escritorio, NO toca el estado
window.addEventListener('resize', () => {
    if (window.innerWidth > 1050) {
        overlay.classList.remove('active');
        const mainContent = document.getElementById('mainContent');
        if (mainContent && sidebarAbierto) {
            mainContent.style.marginLeft = '230px';
        }
    } else {
        const mainContent = document.getElementById('mainContent');
        if (mainContent) mainContent.style.marginLeft = '0';
    }
});

function attachFormSubmitListeners() {
    const container = document.getElementById('content-container');
    if (!container) return;
    const formClientes = container.querySelector('#form-clientes');
    if (formClientes) {
        formClientes.addEventListener('submit', handleFormClientesSubmit);
        console.log('✅ Listener adjuntado a form-clientes');
    }
    const formCabanas = container.querySelector('#form-cabanas');
    if (formCabanas) {
        formCabanas.addEventListener('submit', handleFormCabanasSubmit);
        console.log('✅ Listener adjuntado a form-cabanas');
    }
}

async function handleFormClientesSubmit(event) {
    event.preventDefault();
    event.stopPropagation();
    const container    = document.getElementById('content-container');
    const id           = (container.querySelector('#id')?.value            || '').trim();
    const nroDocumento = (container.querySelector('#nroDocumento')?.value  || '').trim();
    const nombre       = (container.querySelector('#nombre')?.value        || '').trim();
    const apellido     = (container.querySelector('#apellido')?.value      || '').trim();
    const direccion    = (container.querySelector('#direccion')?.value     || '').trim();
    const correo       = (container.querySelector('#correo')?.value        || '').trim();
    const telefono     = (container.querySelector('#telefono')?.value      || '').trim();

    if (!nroDocumento || !nombre || !apellido || !correo || !telefono) {
        alert('❌ Por favor completa todos los campos requeridos');
        return;
    }
    try {
        if (id) {
            await editarCliente(id, nroDocumento, nombre, apellido, direccion, correo, telefono);
            alert('✅ ¡Cliente actualizado correctamente!');
        } else {
            await crearCliente(nroDocumento, nombre, apellido, direccion, correo, telefono);
            alert('✅ ¡Cliente creado correctamente!');
        }
        document.getElementById('modal-clientes')?.classList.remove('activo');
        container.querySelector('#form-clientes')?.reset();
        const idField = container.querySelector('#id');
        if (idField) idField.value = '';
        const titleField = container.querySelector('#clientes-form-title');
        if (titleField) titleField.textContent = '➕ Nuevo Cliente';
        listarClientes();
    } catch (error) {
        console.error('❌ Error:', error);
        alert('❌ Error: ' + error.message);
    }
}

async function handleFormCabanasSubmit(event) {
    event.preventDefault();
    event.stopPropagation();
    const container         = document.getElementById('content-container');
    const id                = (container.querySelector('#cabana-id')?.value        || '').trim();
    const nombreCabana      =  container.querySelector('#nombreCabana')?.value     || '';
    const descripcion       =  container.querySelector('#descripcionCabana')?.value || '';
    const capacidadPersonas =  container.querySelector('#capacidadPersonas')?.value || '';
    const precioNoche       =  container.querySelector('#precioNoche')?.value      || '';
    const estado            =  container.querySelector('#estadoCabana')?.value     || '1';
    const imagenUrl         =  container.querySelector('#imagenCabana')?.value     || '';

    try {
        if (id) {
            await editarCabana(id, nombreCabana, descripcion, capacidadPersonas, precioNoche, estado, imagenUrl);
            alert('✅ ¡Cabaña actualizada correctamente!');
        } else {
            await crearCabana(nombreCabana, descripcion, capacidadPersonas, precioNoche, estado, imagenUrl);
            alert('✅ ¡Cabaña creada correctamente!');
        }
        document.getElementById('modal-cabanas')?.classList.remove('activo');
        container.querySelector('#form-cabanas')?.reset();
        const cabanaId = container.querySelector('#cabana-id');
        if (cabanaId) cabanaId.value = '';
        const titleField = container.querySelector('#cabanas-form-title');
        if (titleField) titleField.textContent = '➕ Nueva Cabaña';
        listarCabanas();
    } catch (error) {
        console.error(error);
        alert('❌ Error: ' + error.message);
    }
}

document.addEventListener('click', (event) => {
    const container = document.getElementById('content-container');
    if (event.target.id === 'btnLimpiarCliente') {
        container.querySelector('#form-clientes')?.reset();
        const idField = container.querySelector('#id');
        if (idField) idField.value = '';
        document.getElementById('modal-clientes')?.classList.remove('activo');
    }
    if (event.target.id === 'btnLimpiarCabana') {
        container.querySelector('#form-cabanas')?.reset();
        const cabanaId = container.querySelector('#cabana-id');
        if (cabanaId) cabanaId.value = '';
        document.getElementById('modal-cabanas')?.classList.remove('activo');
    }
});

document.addEventListener('DOMContentLoaded', async () => {
    // ✅ Aplicar estado inicial del sidebar según tamaño de pantalla
    aplicarEstadoSidebar(sidebarAbierto);
    await cargarPagina('clientes');
    listarClientes();
    document.querySelector('.nav-tab.activo')?.classList.add('activo');
});