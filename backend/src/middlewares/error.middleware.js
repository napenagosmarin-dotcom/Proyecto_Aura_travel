// backend/src/middlewares/error.middleware.js
import { CustomError } from '../errors/CustomError.js';

export const notFound = (req, res, next) => {
    const error = new CustomError(`Ruta no encontrada: ${req.originalUrl}`, 404);
    next(error);
};

export const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // Log error only if not a 404
    if (error.statusCode !== 404) {
        console.error(err);
    }

    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        const message = 'Recurso no encontrado';
        error = new CustomError(message, 404);
    }

    // Mongoose duplicate key
    if (err.code === 11000) {
        const message = 'Valor duplicado en base de datos';
        error = new CustomError(message, 400);
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val => val.message);
        error = new CustomError(message, 400);
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        const message = 'Token inválido';
        error = new CustomError(message, 401);
    }

    if (err.name === 'TokenExpiredError') {
        const message = 'Token expirado';
        error = new CustomError(message, 401);
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Error del servidor',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};