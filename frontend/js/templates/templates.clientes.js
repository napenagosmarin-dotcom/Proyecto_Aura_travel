/**
 * Templates HTML - Módulo de Clientes
 */

export function emptyStateClientes() {
    return `
        <div class="empty-state">
            <p class="empty-title">👥 No hay clientes registrados</p>
            <p class="empty-subtitle">Agrega un nuevo cliente usando el botón ➕ Nuevo Cliente</p>
        </div>
    `;
}

export function emptyStateBusqueda() {
    return `
        <div class="empty-state">
            <p class="empty-title">🔍 Sin resultados</p>
            <p class="empty-subtitle">No se encontraron clientes con ese criterio de búsqueda</p>
        </div>
    `;
}

export function tableClientesStart() {
    return `
        <div class="table-wrapper">
        <table class="tabla-clientes">
            <thead>
                <tr>
                    <th>Documento</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Dirección</th>
                    <th>Correo</th>
                    <th>Teléfono</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;
}

export function rowCliente(c) {
    const clienteId = c.IDCliente ?? c.idCliente ?? c.id;
    const activo = c.Estado === 1 || c.Estado === true || c.Estado === '1';

    const estadoBadge = activo
        ? `<span class="badge badge-green">✅ Activo</span>`
        : `<span class="badge badge-red">❌ Inactivo</span>`;

    const btnEstado = activo
        ? `<button class="btn btn-estado-off estado-btn" data-id="${clienteId}" data-estado="0">🔴 Desactivar</button>`
        : `<button class="btn btn-estado-on estado-btn"  data-id="${clienteId}" data-estado="1">🟢 Activar</button>`;

    // Escapar comillas en atributos data-*
    const correo   = (c.Correo ?? c.Email ?? '').replace(/"/g, '&quot;');
    const nombre   = (c.Nombre ?? '').replace(/"/g, '&quot;');
    const apellido = (c.Apellido ?? '').replace(/"/g, '&quot;');
    const direccion = (c.Direccion ?? '').replace(/"/g, '&quot;');
    const nroDoc   = (c.NroDocumento ?? '').replace(/"/g, '&quot;');
    const telefono = (c.Telefono ?? '').replace(/"/g, '&quot;');

    return `
        <tr data-id="${clienteId}">
            <td><strong>${c.NroDocumento ?? ''}</strong></td>
            <td>${c.Nombre ?? ''}</td>
            <td>${c.Apellido ?? ''}</td>
            <td>${c.Direccion ?? '-'}</td>
            <td>${correo}</td>
            <td><span class="badge badge-telefono">${c.Telefono ?? ''}</span></td>
            <td class="acciones">
                <button class="btn btn-edit edit-btn"
                    data-id="${clienteId}"
                    data-nrodocumento="${nroDoc}"
                    data-nombre="${nombre}"
                    data-apellido="${apellido}"
                    data-direccion="${direccion}"
                    data-correo="${correo}"
                    data-telefono="${telefono}">
                    ✏️ Editar
                </button>
                ${btnEstado}
                <button class="btn btn-delete delete-btn" data-id="${clienteId}">
                    🗑️ Eliminar
                </button>
            </td>
        </tr>
    `;
}

export function tableClientesEnd() {
    return '</tbody></table></div>';
}

export function errorMessage(mensaje) {
    return `<p class="error-message">❌ ${mensaje}</p>`;
}

export default { emptyStateClientes, emptyStateBusqueda, tableClientesStart, rowCliente, tableClientesEnd, errorMessage };