// NAVEGACIÓN
function mostrarSeccion(seccion) {
    // Ocultar todas las secciones
    document.querySelectorAll('.seccion').forEach(s => s.classList.remove('activa'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('activo'));

    // Mostrar la sección activa
    document.getElementById(`seccion-${seccion}`).classList.add('activa');
    event.target.classList.add('activo');

    // Cargar datos al cambiar de pestaña
    if (seccion === 'clientes') listarClientes();
    if (seccion === 'cabanas') listarCabanas();
}



// CLIENTES

// Función para listar clientes
async function listarClientes() {
    const res = await fetch("/api/clientes");
    if (!res.ok) {
        console.error('error al listar clientes', res.status);
        return;
    }
    const clientes = await res.json();

    if (clientes.length === 0) {
        document.getElementById("lista").innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #94a3b8;">
                <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">👥 No hay clientes registrados</p>
                <p style="font-size: 0.9rem;">Agrega un nuevo cliente usando el formulario</p>
            </div>
        `;
        return;
    }

    let html = `<table border='1'><thead><tr><th>Documento</th><th>Nombre</th><th>Apellido</th><th>Correo</th><th>Teléfono</th><th>Acciones</th></tr></thead><tbody>`;

    clientes.forEach(c => {
        const clienteId = c.IDCliente ?? c.idCliente ?? c.id;
        html += `
        <tr>
            <td><strong>${c.NroDocumento}</strong></td>
            <td>${c.Nombre}</td>
            <td>${c.Apellido}</td>
            <td>${c.Correo}</td>
            <td><span style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-weight: 600;">${c.Telefono}</span></td>
            <td style="min-width: 200px;">
                <button class="edit-btn" data-id="${clienteId}" data-nrodocumento="${c.NroDocumento}" data-nombre="${c.Nombre}" data-apellido="${c.Apellido}" data-correo="${c.Correo}" data-telefono="${c.Telefono}">✏️ Editar</button>
                <button class="delete-btn" data-id="${clienteId}">🗑️ Eliminar</button>
            </td>
        </tr>`;
    });

    html += "</tbody></table>";
    document.getElementById("lista").innerHTML = html;

    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            prepararEdicion(id, btn.dataset.nrodocumento, btn.dataset.nombre, btn.dataset.apellido, btn.dataset.correo, btn.dataset.telefono);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => eliminarCliente(btn.dataset.id));
    });
}

// Llenar el formulario para editar cliente
function prepararEdicion(id, nroDocumento, nombre, apellido, correo, telefono) {
    document.getElementById("id").value = id;
    document.getElementById("nroDocumento").value = nroDocumento;
    document.getElementById("nombre").value = nombre;
    document.getElementById("apellido").value = apellido;
    document.getElementById("correo").value = correo;
    document.getElementById("telefono").value = telefono;

    document.getElementById('clientes-form-title').textContent = '✏️ Editar Cliente';
    document.querySelector('#seccion-clientes .form-container').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    document.getElementById("nroDocumento").focus();
}

// Editar cliente
async function editar(id, NroDocumento, Nombre, Apellido, Correo, Telefono) {
    if (!id || id === '') throw new Error('ID de cliente inválido');
    const res = await fetch(`/api/clientes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ NroDocumento, Nombre, Apellido, Correo, Telefono })
    });
    if (!res.ok) throw new Error('Error al actualizar cliente: ' + res.status);
    return res;
}

// Eliminar cliente
async function eliminarCliente(id) {
    if (confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
        try {
            await fetch(`/api/clientes/${id}`, { method: "DELETE" });
            listarClientes();
        } catch (err) {
            console.error('Error al eliminar:', err);
            alert('Error al eliminar el cliente');
        }
    }
}

// Evento formulario clientes
document.getElementById("form-clientes").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("id").value;
    const nroDocumento = document.getElementById("nroDocumento").value;
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;

    try {
        if (id && id !== '') {
            await editar(id, nroDocumento, nombre, apellido, correo, telefono);
            alert('✅ ¡Cliente actualizado correctamente!');
        } else {
            alert('❌ Error: Para crear clientes usa la ruta POST en tu API');
        }
    } catch (err) {
        console.error('error en submit:', err);
        alert('❌ Error: ' + err.message);
    }

    document.getElementById("form-clientes").reset();
    document.getElementById("id").value = "";
    document.getElementById('clientes-form-title').textContent = 'Editar Cliente';
    listarClientes();
});


// CABAÑAS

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
            <div style="text-align: center; padding: 2rem; color: #94a3b8;">
                <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">🏕️ No hay cabañas registradas</p>
                <p style="font-size: 0.9rem;">Agrega una nueva cabaña usando el formulario</p>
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
            ? `<span style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-weight: 600;">✅ Disponible</span>`
            : `<span style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-weight: 600;">❌ No disponible</span>`;

        html += `
        <tr>
            <td><strong>${cabanaId}</strong></td>
            <td>${c.NombreCabana}</td>
            <td>${c.Descripcion}</td>
            <td style="text-align:center;">${c.CapacidadPersonas ?? '-'} 👤</td>
            <td>
                <span style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-weight: 600;">
                    $${Number(c.PrecioNoche).toLocaleString('es-CO')}
                </span>
            </td>
            <td>${estadoBadge}</td>
            <td style="min-width: 240px;">
                <button class="ver-habitaciones-btn" data-id="${cabanaId}">🛏️ Habitaciones</button>
                <button class="edit-cabana-btn"
                    data-id="${cabanaId}"
                    data-nombrecabana="${c.NombreCabana}"
                    data-descripcion="${c.Descripcion}"
                    data-capacidadpersonas="${c.CapacidadPersonas ?? ''}"
                    data-precionoche="${c.PrecioNoche}"
                    data-estado="${c.Estado}">✏️ Editar</button>
                <button class="delete-cabana-btn" data-id="${cabanaId}">🗑️ Eliminar</button>
            </td>
        </tr>
        <tr id="habitaciones-row-${cabanaId}" style="display:none;">
            <td colspan="7" style="padding: 0 1rem 1rem 1rem; background: #f8f9fa;">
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
            listaDiv.innerHTML = `
                <p style="color: #94a3b8; font-size: 0.9rem; padding: 0.5rem 0;">
                    🛏️ Esta cabaña no tiene habitaciones asignadas aún.
                </p>`;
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
                ? `<span style="background:#22c55e; color:white; padding:0.2rem 0.6rem; border-radius:20px; font-size:0.8rem; font-weight:600;">✅ Activa</span>`
                : `<span style="background:#ef4444; color:white; padding:0.2rem 0.6rem; border-radius:20px; font-size:0.8rem; font-weight:600;">❌ Inactiva</span>`;

            tablaHab += `
                <tr>
                    <td><strong>${h.IDHabitacion}</strong></td>
                    <td>${h.NombreHabitacion || '-'}</td>
                    <td>${h.Descripcion || '-'}</td>
                    <td>
                        <span style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color:white; padding:0.2rem 0.6rem; border-radius:20px; font-size:0.85rem; font-weight:600;">
                            $${h.Costo ? Number(h.Costo).toLocaleString('es-CO') : '0'}
                        </span>
                    </td>
                    <td>${estadoHab}</td>
                </tr>`;
        });

        tablaHab += '</tbody></table>';
        listaDiv.innerHTML = tablaHab;

    } catch (err) {
        console.error('Error cargando habitaciones:', err);
        listaDiv.innerHTML = `<p style="color:#ef4444;">❌ Error al cargar habitaciones</p>`;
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

listarClientes();
