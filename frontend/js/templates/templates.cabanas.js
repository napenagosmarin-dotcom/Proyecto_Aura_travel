/**
 * Templates HTML - Módulo de Cabañas
 * Incluye: botón Ver imagen, buscador, paginación
 */

export function emptyStateCabanas() {
    return `
        <div class="empty-state">
            <p class="empty-title">🏕️ No hay cabañas registradas</p>
            <p class="empty-subtitle">Agrega una nueva cabaña usando el botón ➕ Nueva Cabaña</p>
        </div>
    `;
}

export function emptyStateBusqueda() {
    return `
        <div class="empty-state">
            <p class="empty-title">🔍 Sin resultados</p>
            <p class="empty-subtitle">No se encontraron cabañas con ese criterio de búsqueda</p>
        </div>
    `;
}

export function tableCabanasStart() {
    return `
        <div class="table-wrapper">
        <table class="tabla-cabanas">
            <thead>
                <tr>
                    <th>Foto</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Capacidad</th>
                    <th>Precio/Noche</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;
}

export function rowCabana(c) {
    const cabanaId = c.IDCabana;
    const estadoBadge = c.Estado
        ? `<span class="badge badge-green">✅ Disponible</span>`
        : `<span class="badge badge-red">❌ No disponible</span>`;

    // 🔧 CORRECCIÓN: Se cambió c.ImagenUrl por c.ImagenCabana
    const imagenUrl = c.ImagenCabana || c.imagen || '';
    
    // Miniatura de imagen o ícono de placeholder
    const miniatura = imagenUrl && imagenUrl.trim() !== ''
        ? `<img src="${imagenUrl}" alt="${c.NombreCabana}" class="cabana-thumbnail">`
        : `<div class="cabana-thumbnail-placeholder">🖼️</div>`;

    return `
        <tr data-id="${cabanaId}">
            <td class="foto-cell">${miniatura}</td>
            <td><strong>${c.NombreCabana}</strong></td>
            <td>${c.Descripcion ?? '-'}</td>
            <td class="text-center">${c.CapacidadPersonas ?? '-'} 👤</td>
            <td><span class="badge badge-precio">$${Number(c.PrecioNoche).toLocaleString('es-CO')}</span></td>
            <td class="acciones">
                <button class="btn btn-ver ver-cabana-btn"
                    data-id="${cabanaId}"
                    data-nombre="${c.NombreCabana}"
                    data-descripcion="${c.Descripcion ?? ''}"
                    data-capacidad="${c.CapacidadPersonas ?? '-'}"
                    data-precio="${c.PrecioNoche}"
                    data-estado="${c.Estado}"
                    data-imagen="${imagenUrl}">
                    👁️ Ver
                </button>
                <button class="btn btn-info ver-habitaciones-btn" data-id="${cabanaId}">
                    🛏️ Habitaciones
                </button>
                <button class="btn btn-edit edit-cabana-btn"
                    data-id="${cabanaId}"
                    data-nombrecabana="${c.NombreCabana}"
                    data-descripcion="${c.Descripcion ?? ''}"
                    data-capacidadpersonas="${c.CapacidadPersonas ?? ''}"
                    data-precionoche="${c.PrecioNoche}"
                    data-estado="${c.Estado}"
                    data-imagen="${imagenUrl}">
                    ✏️ Editar
                </button>
                <button class="btn btn-delete delete-cabana-btn" data-id="${cabanaId}">
                    🗑️ Eliminar
                </button>
            </td>
        </tr>
        <tr class="habitaciones-row" id="habitaciones-row-${cabanaId}" style="display:none;">
            <td colspan="6" class="habitaciones-cell">
                <div class="habitaciones-panel" id="habitaciones-panel-${cabanaId}">
                    <h4>🛏️ Habitaciones de: ${c.NombreCabana}</h4>
                    <div class="habitaciones-lista" id="habitaciones-lista-${cabanaId}">Cargando...</div>
                </div>
            </td>
        </tr>
    `;
}

export function tableCabanasEnd() {
    return '</tbody></table></div>';
}

export function tableHabitacionesStart() {
    return `
        <table class="tabla-habitaciones">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Costo</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
    `;
}

export function rowHabitacion(h) {
    const estadoHab = h.Estado
        ? `<span class="badge badge-green badge-sm">✅ Activa</span>`
        : `<span class="badge badge-red badge-sm">❌ Inactiva</span>`;

    return `
        <tr data-id="${h.IDHabitacion}">
            <td><strong>${h.IDHabitacion}</strong></td>
            <td>${h.NombreHabitacion || '-'}</td>
            <td>${h.Descripcion || '-'}</td>
            <td><span class="badge badge-precio badge-sm">$${h.Costo ? Number(h.Costo).toLocaleString('es-CO') : '0'}</span></td>
            <td>${estadoHab}</td>
        </tr>
    `;
}

export function tableHabitacionesEnd() {
    return '</tbody></table>';
}

export function emptyStateHabitaciones() {
    return `<p class="empty-habitaciones">🛏️ Esta cabaña no tiene habitaciones asignadas aún.</p>`;
}

export function errorMessage(mensaje) {
    return `<p class="error-message">❌ ${mensaje}</p>`;
}

export default {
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
};
