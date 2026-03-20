// Cabaña controller: recibe las peticiones y envía la respuesta al servidor

const cabanaService = require('../services/cabanas.service');

// Obtener todas las cabañas
const getAllCabanas = async (req, res) => {
    try {
        const cabanas = await cabanaService.getAll();
        res.json(cabanas);
    } catch (error) {
        console.error('Error en getAllCabanas:', error);
        res.status(500).json({ message: 'Error al obtener cabañas', error: error.message });
    }
};

// Obtener cabaña por IDCabana
const getCabanaById = async (req, res) => {
    try {
        const cabana = await cabanaService.getById(req.params.IDCabana);
        if (cabana) {
            res.json(cabana);
        } else {
            res.status(404).json({ message: 'Cabaña no encontrada' });
        }
    } catch (error) {
        console.error('Error en getCabanaById:', error);
        res.status(500).json({ message: 'Error al obtener cabaña', error: error.message });
    }
};

// Obtener habitaciones de una cabaña
const getHabitacionesByCabana = async (req, res) => {
    try {
        const habitaciones = await cabanaService.getHabitacionesByCabana(req.params.IDCabana);
        res.json(habitaciones);
    } catch (error) {
        console.error('Error en getHabitacionesByCabana:', error);
        res.status(500).json({ message: 'Error al obtener habitaciones', error: error.message });
    }
};

// Crear cabaña
const createCabana = async (req, res) => {
    try {
        const cabana = await cabanaService.createCabana(req.body);
        res.status(201).json(cabana);
    } catch (error) {
        console.error('Error en createCabana:', error);
        res.status(500).json({ message: 'Error al crear cabaña', error: error.message });
    }
};

// Editar cabaña
const updateCabana = async (req, res) => {
    try {
        const cabana = await cabanaService.updateCabana(
            req.params.IDCabana,
            req.body
        );
        res.json(cabana);
    } catch (error) {
        console.error('Error en updateCabana:', error);
        res.status(500).json({ message: 'Error al actualizar cabaña', error: error.message });
    }
};

// Actualizar estado de la cabaña
const updateEstadoCabana = async (req, res) => {
    try {
        const cabana = await cabanaService.updateEstadoCabana(
            req.params.IDCabana,
            req.body.Estado
        );
        res.json(cabana);
    } catch (error) {
        console.error('Error en updateEstadoCabana:', error);
        res.status(500).json({ message: 'Error al actualizar estado', error: error.message });
    }
};

// Eliminar cabaña
const deleteCabana = async (req, res) => {
    try {
        await cabanaService.remove(req.params.IDCabana);
        res.json({ message: 'Cabaña eliminada' });
    } catch (error) {
        console.error('Error en deleteCabana:', error);
        res.status(500).json({ message: 'Error al eliminar cabaña', error: error.message });
    }
};

module.exports = {
    getAllCabanas,
    getCabanaById,
    getHabitacionesByCabana,
    createCabana,
    updateCabana,
    updateEstadoCabana,
    deleteCabana
};