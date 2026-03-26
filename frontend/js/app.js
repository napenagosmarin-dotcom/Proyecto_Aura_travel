// Navegación entre secciones
function mostrarSeccion(seccion) {
    document.querySelectorAll('.seccion').forEach(s => s.classList.remove('activa'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('activo'));

    document.getElementById(`seccion-${seccion}`).classList.add('activa');
    event.target.classList.add('activo');

    if (seccion === 'clientes') listarClientes();
    if (seccion === 'cabanas') listarCabanas();
}

// Inicializar cargando clientes
listarClientes();