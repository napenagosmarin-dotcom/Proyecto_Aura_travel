// backend/src/errors/CustomError.js

export class CustomError extends Error {
    constructor(message, statusCode = 500, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.name = this.constructor.name;

        Error.captureStackTrace(this, this.constructor);
    }
}

export class ValidationError extends CustomError {
    constructor(message) {
        super(message, 400);
    }
}

export class NotFoundError extends CustomError {
    constructor(resource = 'Recurso') {
        super(`${resource} no encontrado`, 404);
    }
}

export class DatabaseError extends CustomError {
    constructor(message) {
        super(`Error de base de datos: ${message}`, 500);
    }
}