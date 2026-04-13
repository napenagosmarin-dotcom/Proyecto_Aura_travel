// backend/src/middlewares/validation.middleware.js

export const validarCliente = (req, res, next) => {
    const { NroDocumento, Nombre, Apellido, Correo, Telefono } = req.body;
    const errores = [];
    if (!NroDocumento || NroDocumento.trim() === '') errores.push('Documento obligatorio');
    if (!Nombre       || Nombre.trim()       === '') errores.push('Nombre obligatorio');
    if (!Apellido     || Apellido.trim()     === '') errores.push('Apellido obligatorio');
    if (!Correo       || Correo.trim()       === '') errores.push('Correo obligatorio');
    if (!Telefono     || Telefono.trim()     === '') errores.push('Teléfono obligatorio');
    // Direccion es opcional según la BD (NULL permitido)
    if (errores.length > 0) return res.status(400).json({ message: 'Datos inválidos', errores });
    next();
};

export const validarCabana = (req, res, next) => {
    const { NombreCabana, PrecioNoche } = req.body;
    const errores = [];
    if (!NombreCabana || NombreCabana.trim() === '') errores.push('Nombre de cabaña obligatorio');
    if (!PrecioNoche  || isNaN(PrecioNoche)  || PrecioNoche <= 0) errores.push('Precio inválido');
    if (errores.length > 0) return res.status(400).json({ message: 'Datos inválidos', errores });
    next();
};
