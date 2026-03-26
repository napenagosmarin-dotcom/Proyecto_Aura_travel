const db = require('../config/db');

// Crear cliente
const create = async (cliente) => {
    const { NroDocumento, Nombre, Apellido, Correo, Telefono, Estado } = cliente;

    const [result] = await db.execute(
        `INSERT INTO clientes 
        (NroDocumento, Nombre, Apellido, Correo, Telefono, Estado) 
        VALUES (?, ?, ?, ?, ?, ?)`,
        [NroDocumento, Nombre, Apellido, Correo, Telefono, Estado ?? 1]
    );

    return { IDCliente: result.insertId, ...cliente };
};

// Obtener todos los clientes
const getAll = async () => {
    const [rows] = await db.execute('SELECT * FROM clientes');
    return rows;
};

// Obtener cliente por IDCliente
const getById = async (id) => {
    const [rows] = await db.execute(
        'SELECT * FROM clientes WHERE IDCliente = ?',
        [id]
    );
    return rows[0];
};

// Actualizar cliente
const updateCliente = async (id, cliente) => {
    const { NroDocumento, Nombre, Apellido, Correo, Telefono } = cliente;

    await db.execute(
        `UPDATE clientes 
         SET NroDocumento=?, Nombre=?, Apellido=?, Correo=?, Telefono=? 
         WHERE IDCliente=?`,
        [NroDocumento, Nombre, Apellido, Correo, Telefono, id]
    );

    return { IDCliente: id, ...cliente };
};

// Actualizar estado del cliente
const updateEstadoCliente = async (id, estado) => {
    await db.execute(
        'UPDATE clientes SET Estado=? WHERE IDCliente=?',
        [estado, id]
    );
    return { IDCliente: id, Estado: estado };
};

// Eliminar cliente
const remove = async (id) => {
    await db.execute(
        'DELETE FROM clientes WHERE IDCliente=?',
        [id]
    );
};

module.exports = {
    create,
    getAll,
    getById,
    updateCliente,
    updateEstadoCliente,
    remove
};
