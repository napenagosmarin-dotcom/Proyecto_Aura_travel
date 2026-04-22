// backend/JS/main.js - Funciones de utilidad y configuración del proyecto

// FUNCIONES DE VALIDACIÓN
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const isValidPhone = (phone) => /^[\d\s\-()]+$/.test(phone) && phone.length >= 7;
export const isNotEmpty = (value) => value && value.trim().length > 0;
export const isInRange = (value, min, max) => !isNaN(value) && value >= min && value <= max;

// FUNCIONES DE FORMATEO
export const capitalize = (str) => !str ? '' : str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
export const formatCurrency = (amount, currency = 'USD') => new Intl.NumberFormat('es-ES', { style: 'currency', currency }).format(amount);
export const truncateText = (text, maxLength = 100) => !text ? '' : text.length > maxLength ? text.substring(0, maxLength) + '...' : text;

// FUNCIONES DE MANEJO DE DATOS
export const pickProperties = (obj, keys) => {
    const result = {};
    keys.forEach(key => { if (key in obj) result[key] = obj[key]; });
    return result;
};

export const omitProperties = (obj, keys) => {
    const result = { ...obj };
    keys.forEach(key => delete result[key]);
    return result;
};

export const sortByProperty = (arr, key, order = 'asc') => 
    [...arr].sort((a, b) => a[key] < b[key] ? (order === 'asc' ? -1 : 1) : a[key] > b[key] ? (order === 'asc' ? 1 : -1) : 0);

export const filterByProperty = (arr, key, value) => arr.filter(item => item[key] === value);

// FUNCIONES DE LOGGING
export const log = (level, message) => {
    const timestamp = new Date().toLocaleString('es-ES');
    console.log(`[${timestamp}] [${level}] ${message}`);
};

export const handleError = (error, context = '') => {
    const errorMessage = error.message || 'Error desconocido';
    log('ERROR', `${context}: ${errorMessage}`);
    return { success: false, message: errorMessage, context };
};

// FUNCIONES DE BÚSQUEDA
export const searchInArray = (arr, searchTerm, searchKeys) => {
    const term = searchTerm.toLowerCase();
    return arr.filter(item => searchKeys.some(key => String(item[key]).toLowerCase().includes(term)));
};

// FUNCIONES DE PAGINACIÓN
export const paginate = (arr, page = 1, pageSize = 10) => {
    const totalItems = arr.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (page - 1) * pageSize;
    return {
        items: arr.slice(startIndex, startIndex + pageSize),
        currentPage: page,
        pageSize,
        totalItems,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
    };
};

// CONFIGURACIÓN DEL PROYECTO
export const getClienteProperties = () => ['documento', 'nombre', 'apellido', 'direccion', 'correo', 'telefono'];
export const getCabanaProperties = () => ['nombre', 'descripcion', 'capacidad', 'precio', 'imagenUrl'];

// VALIDACIÓN DE CLIENTES
export const validateCliente = (cliente) => {
    const errors = [];
    if (!isNotEmpty(cliente.documento)) errors.push('Documento es requerido');
    if (!isNotEmpty(cliente.nombre)) errors.push('Nombre es requerido');
    if (!isNotEmpty(cliente.apellido)) errors.push('Apellido es requerido');
    if (!isNotEmpty(cliente.direccion)) errors.push('Dirección es requerida');
    if (!isValidEmail(cliente.correo)) errors.push('Email inválido');
    if (!isValidPhone(cliente.telefono)) errors.push('Teléfono inválido');
    return { isValid: errors.length === 0, errors };
};

// VALIDACIÓN DE CABAÑAS
export const validateCabana = (cabana) => {
    const errors = [];
    if (!isNotEmpty(cabana.nombre)) errors.push('Nombre de cabaña es requerido');
    if (!isNotEmpty(cabana.descripcion)) errors.push('Descripción es requerida');
    if (!isInRange(cabana.capacidad, 1, 100)) errors.push('Capacidad debe estar entre 1 y 100');
    if (!isInRange(cabana.precio, 0, 1000000)) errors.push('Precio debe estar entre 0 y 1000000');
    return { isValid: errors.length === 0, errors };
};

// INFORMACIÓN DEL SERVIDOR
export const logServerInfo = () => {
    log('INFO', '=== SERVIDOR INICIADO ===');
    log('INFO', `Node.js versión: ${process.version}`);
    log('INFO', `Plataforma: ${process.platform}`);
    log('INFO', '========================');
};

export default {
    isValidEmail, isValidPhone, isNotEmpty, isInRange, capitalize, formatCurrency, truncateText,
    pickProperties, omitProperties, sortByProperty, filterByProperty, log, handleError, searchInArray,
    paginate, getClienteProperties, getCabanaProperties, validateCliente, validateCabana, logServerInfo
};
