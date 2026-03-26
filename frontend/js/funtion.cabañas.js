const panelsAbiertos = new Set();

// Listar cabañas
async function listarCabanas() {
    const res = await fetch('/api/cabanas');
    if (!res.ok) {
        console.error('Error al listar cabañas', res.status);
        return;
    }
    const cabanas = await res.json();

    if (cabanas.length === 0) {
        document.getElementById('lista-cabanas').innerHTML = `
            <div class="empty-state">
                <p class="empty-title">🏕️ No hay cabañas registradas</p>
                <p class="empty-subtitle">Agrega una nueva cabaña usando el formulario</p>
            </div>
        `;
        return;
    }

    let html = `
        <table border='1'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Capacidad</th>
                    <th>Precio/Noche</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>`;

    cabanas.forEach(c => {
        const cabanaId = c.IDCabana;
        const estadoBadge = c.Estado
            ? `<span class="badge badge-green">✅ Disponible</span>`
            : `<span class="badge badge-red">❌ No disponible</span>`;

        html += `
        <tr>
            <td><strong>${cabanaId}</strong></td>
            <td>${c.NombreCabana}</td>
            <td>${c.Descripcion}</td>
            <td class="text-center">${c.CapacidadPersonas ?? '-'} 👤</td>
            <td><span class="badge badge-blue">$${Number(c.PrecioNoche).toLocaleString('es-CO')}</span></td>
            <td>${estadoBadge}</td>
            <td style="min-width: 280px; white-space: nowrap;">
                <button class="ver-habitaciones-btn" data-id="${cabanaId}">🛏️ Habitaciones</button>
                <button class="edit-btn edit-cabana-btn"
                    data-id="${cabanaId}"
                    data-nombrecabana="${c.NombreCabana}"
                    data-descripcion="${c.Descripcion}"
                    data-capacidadpersonas="${c.CapacidadPersonas ?? ''}"
                    data-precionoche="${c.PrecioNoche}"
                    data-estado="${c.Estado}">✏️ Editar</button>
                <button class="delete-btn delete-cabana-btn" data-id="${cabanaId}">🗑️ Eliminar</button>
            </td>
        </tr>
        <tr id="habitaciones-row-${cabanaId}" style="display:none;">
            <td colspan="7" class="habitaciones-row-wrapper">
                <div class="habitaciones-panel" id="habitaciones-panel-${cabanaId}">
                    <h3>🛏️ Habitaciones de: ${c.NombreCabana}</h3>
                    <div id="habitaciones-lista-${cabanaId}">Cargando...</div>
                </div>
            </td>
        </tr>`;
    });

    html += '</tbody></table>';
    document.getElementById('lista-cabanas').innerHTML = html;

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
                btn.dataset.estado
            );
        });
    });

    document.querySelectorAll('.delete-cabana-btn').forEach(btn => {
        btn.addEventListener('click', () => eliminarCabana(btn.dataset.id));
    });
}

// Mostrar/ocultar habitaciones
async function toggleHabitaciones(idCabana) {
    const row = document.getElementById(`habitaciones-row-${idCabana}`);
    const listaDiv = document.getElementById(`habitaciones-lista-${idCabana}`);
    const btn = document.querySelector(`.ver-habitaciones-btn[data-id="${idCabana}"]`);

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
        const res = await fetch(`/api/cabanas/${idCabana}/habitaciones`);
        if (!res.ok) throw new Error('Error al obtener habitaciones');
        const habitaciones = await res.json();

        if (habitaciones.length === 0) {
            listaDiv.innerHTML = `<p class="empty-habitaciones">🛏️ Esta cabaña no tiene habitaciones asignadas aún.</p>`;
            return;
        }

        let tablaHab = `
            <table border='1'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Costo</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>`;

        habitaciones.forEach(h => {
            const estadoHab = h.Estado
                ? `<span class="badge badge-green badge-sm">✅ Activa</span>`
                : `<span class="badge badge-red badge-sm">❌ Inactiva</span>`;

            tablaHab += `
                <tr>
                    <td><strong>${h.IDHabitacion}</strong></td>
                    <td>${h.NombreHabitacion || '-'}</td>
                    <td>${h.Descripcion || '-'}</td>
                    <td><span class="badge badge-blue badge-sm">$${h.Costo ? Number(h.Costo).toLocaleString('es-CO') : '0'}</span></td>
                    <td>${estadoHab}</td>
                </tr>`;
        });

        tablaHab += '</tbody></table>';
        listaDiv.innerHTML = tablaHab;

    } catch (err) {
        console.error('Error cargando habitaciones:', err);
        listaDiv.innerHTML = `<p class="error-text">❌ Error al cargar habitaciones</p>`;
    }
}

// Llenar formulario para editar cabaña
function prepararEdicionCabana(id, nombreCabana, descripcion, capacidadPersonas, precioNoche, estado) {
    document.getElementById('cabana-id').value = id;
    document.getElementById('nombreCabana').value = nombreCabana;
    document.getElementById('descripcionCabana').value = descripcion;
    document.getElementById('capacidadPersonas').value = capacidadPersonas;
    document.getElementById('precioNoche').value = precioNoche;
    document.getElementById('estadoCabana').value = estado;

    document.getElementById('cabanas-form-title').textContent = '✏️ Editar Cabaña';
    document.querySelector('#seccion-cabanas .form-container').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    document.getElementById('nombreCabana').focus();
}

// Crear cabaña
async function crearCabana(NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado) {
    const res = await fetch('/api/cabanas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado })
    });
    if (!res.ok) throw new Error('Error al crear cabaña: ' + res.status);
    return res;
}

// Editar cabaña
async function editarCabana(id, NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado) {
    if (!id || id === '') throw new Error('ID de cabaña inválido');
    const res = await fetch(`/api/cabanas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado })
    });
    if (!res.ok) throw new Error('Error al actualizar cabaña: ' + res.status);
    return res;
}

// Eliminar cabaña
async function eliminarCabana(id) {
    if (confirm('¿Estás seguro de que deseas eliminar esta cabaña?')) {
        try {
            await fetch(`/api/cabanas/${id}`, { method: 'DELETE' });
            listarCabanas();
        } catch (err) {
            console.error('Error al eliminar:', err);
            alert('❌ Error al eliminar la cabaña');
        }
    }
}

// Evento formulario cabañas
document.getElementById('form-cabanas').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('cabana-id').value;
    const nombreCabana = document.getElementById('nombreCabana').value;
    const descripcion = document.getElementById('descripcionCabana').value;
    const capacidadPersonas = document.getElementById('capacidadPersonas').value;
    const precioNoche = document.getElementById('precioNoche').value;
    const estado = document.getElementById('estadoCabana').value;

    try {
        if (id && id !== '') {
            await editarCabana(id, nombreCabana, descripcion, capacidadPersonas, precioNoche, estado);
            alert('✅ ¡Cabaña actualizada correctamente!');
        } else {
            await crearCabana(nombreCabana, descripcion, capacidadPersonas, precioNoche, estado);
            alert('✅ ¡Cabaña creada correctamente!');
        }
    } catch (err) {
        console.error('Error en submit:', err);
        alert('❌ Error: ' + err.message);
    }

    document.getElementById('form-cabanas').reset();
    document.getElementById('cabana-id').value = '';
    document.getElementById('cabanas-form-title').textContent = '➕ Nueva Cabaña';
    listarCabanas();
});

// Botón limpiar cabañas
document.getElementById('btnLimpiarCabana').addEventListener('click', () => {
    document.getElementById('cabana-id').value = '';
    document.getElementById('cabanas-form-title').textContent = '➕ Nueva Cabaña';
});