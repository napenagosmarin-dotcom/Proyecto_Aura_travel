// backend/src/validators/schemas.js

export const clienteSchema = {
    NroDocumento: {
        required: true,
        type: 'string',
        minLength: 5,
        maxLength: 20
    },
    Nombre: {
        required: true,
        type: 'string',
        minLength: 2,
        maxLength: 50
    },
    Apellido: {
        required: true,
        type: 'string',
        minLength: 2,
        maxLength: 50
    },
    Correo: {
        required: true,
        type: 'email',
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    Telefono: {
        required: true,
        type: 'string',
        minLength: 7,
        maxLength: 15
    }
};

export const cabanaSchema = {
    NombreCabana: {
        required: true,
        type: 'string',
        minLength: 3,
        maxLength: 100
    },
    Descripcion: {
        required: false,
        type: 'string',
        maxLength: 500
    },
    CapacidadPersonas: {
        required: false,
        type: 'number',
        min: 1,
        max: 20
    },
    PrecioNoche: {
        required: true,
        type: 'number',
        min: 0
    },
    Estado: {
        required: false,
        type: 'number',
        enum: [0, 1]
    }
};