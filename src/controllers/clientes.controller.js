// Cliente controller es el encargado de recibir las peticiones
// del cliente y enviar la respuesta al servidor

const clienteService = require('../services/clientes.service');

// Obtener todos los clientes
const getAllClientes = async (req, res) => {
    try {
        const clientes = await clienteService.getAll();
        res.json(clientes);
    } catch (error) {
        console.error('Error en getAllClientes:', error);
        res.status(500).json({ message: 'Error al obtener clientes', error: error.message });
    }
};

// Obtener cliente por IDCliente
const getClienteById = async (req, res) => {
    try {
        const cliente = await clienteService.getById(req.params.IDCliente);

        if (cliente) {
            res.json(cliente);
        } else {
            res.status(404).json({ message: "Cliente no encontrado" });
        }
    } catch (error) {
        console.error('Error en getClienteById:', error);
        res.status(500).json({ message: 'Error al obtener cliente', error: error.message });
    }
};

// Editar cliente
const updateCliente = async (req, res) => {
    try {
        const cliente = await clienteService.updateCliente(
            req.params.IDCliente,
            req.body
        );
        res.json(cliente);
    } catch (error) {
        console.error('Error en updateCliente:', error);
        res.status(500).json({ message: 'Error al actualizar cliente', error: error.message });
    }
};

// Estado del cliente
const updateEstadoCliente = async (req, res) => {
    try {
        const cliente = await clienteService.updateEstadoCliente(
            req.params.IDCliente,
            req.body.Estado
        );
        res.json(cliente);
    } catch (error) {
        console.error('Error en updateEstadoCliente:', error);
        res.status(500).json({ message: 'Error al actualizar estado', error: error.message });
    }
};


// Eliminar cliente
const deleteCliente = async (req, res) => {
    try {
        await clienteService.remove(req.params.IDCliente);
        res.json({ message: "Cliente eliminado" });
    } catch (error) {
        console.error('Error en deleteCliente:', error);
        res.status(500).json({ message: 'Error al eliminar cliente', error: error.message });
    }
};

module.exports = {
    getAllClientes,
    getClienteById,
    updateCliente,
    updateEstadoCliente,
    deleteCliente
};

