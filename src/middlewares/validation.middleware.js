// Validar campos obligatorios de un cliente
const validarCliente = (req, res, next) => {
    const { NroDocumento, Nombre, Apellido, Correo, Telefono } = req.body;
    const errores = [];

    if (!NroDocumento || NroDocumento.trim() === '')
        errores.push('El número de documento es obligatorio');

    if (!Nombre || Nombre.trim() === '')
        errores.push('El nombre es obligatorio');

    if (!Apellido || Apellido.trim() === '')
        errores.push('El apellido es obligatorio');

    if (!Correo || Correo.trim() === '')
        errores.push('El correo es obligatorio');

    if (!Telefono || Telefono.trim() === '')
        errores.push('El teléfono es obligatorio');

    if (errores.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errores });
    }

    next();
};

// Validar campos obligatorios de una cabaña
const validarCabana = (req, res, next) => {
    const { NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche } = req.body;
    const errores = [];

    if (!NombreCabana || NombreCabana.trim() === '')
        errores.push('El nombre de la cabaña es obligatorio');

    if (!Descripcion || Descripcion.trim() === '')
        errores.push('La descripción es obligatoria');

    if (!CapacidadPersonas || isNaN(CapacidadPersonas) || CapacidadPersonas <= 0)
        errores.push('La capacidad debe ser un número mayor a 0');

    if (!PrecioNoche || isNaN(PrecioNoche) || PrecioNoche <= 0)
        errores.push('El precio por noche debe ser un número mayor a 0');

    if (errores.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errores });
    }

    next();
};

module.exports = {
    validarCliente,
    validarCabana
};