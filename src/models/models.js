// Modelo de Cliente - representa la estructura de un cliente en la BD
class Cliente {
    constructor({ IDCliente, NroDocumento, Nombre, Apellido, Correo, Telefono, Estado, IDRol }) {
        this.IDCliente    = IDCliente;
        this.NroDocumento = NroDocumento;
        this.Nombre       = Nombre;
        this.Apellido     = Apellido;
        this.Correo       = Correo;
        this.Telefono     = Telefono;
        this.Estado       = Estado;
        this.IDRol        = IDRol;
    }
}

// Modelo de Cabaña - representa la estructura de una cabaña en la BD
class Cabana {
    constructor({ IDCabana, NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado }) {
        this.IDCabana          = IDCabana;
        this.NombreCabana      = NombreCabana;
        this.Descripcion       = Descripcion;
        this.CapacidadPersonas = CapacidadPersonas;
        this.PrecioNoche       = PrecioNoche;
        this.Estado            = Estado;
    }
}

module.exports = { Cliente, Cabana };