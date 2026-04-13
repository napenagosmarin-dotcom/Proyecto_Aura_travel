-- 📋 Script SQL para crear la estructura de tablas
-- Uso: Ejecuta este script en tu cliente MySQL

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS aura_travel;
USE aura_travel;

-- Crear tabla de clientes
CREATE TABLE IF NOT EXISTS clientes (
    IDCliente INT PRIMARY KEY AUTO_INCREMENT,
    NroDocumento VARCHAR(20) NOT NULL UNIQUE,
    Nombre VARCHAR(100) NOT NULL,
    Apellido VARCHAR(100) NOT NULL,
    Email VARCHAR(255) NOT NULL,
    Telefono VARCHAR(20) NOT NULL,
    Estado INT DEFAULT 1,
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaActualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (Email),
    INDEX idx_documento (NroDocumento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Crear tabla de cabañas
CREATE TABLE IF NOT EXISTS cabanas (
    IDCabana INT PRIMARY KEY AUTO_INCREMENT,
    NombreCabana VARCHAR(100) NOT NULL,
    Descripcion TEXT,
    CapacidadPersonas INT DEFAULT 1,
    PrecioNoche DECIMAL(10, 2) NOT NULL,
    Estado INT DEFAULT 1,
    ImagenUrl VARCHAR(500),
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FechaActualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nombre (NombreCabana)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Crear tabla de habitaciones (opcional)
CREATE TABLE IF NOT EXISTS habitaciones (
    IDHabitacion INT PRIMARY KEY AUTO_INCREMENT,
    IDCabana INT NOT NULL,
    NumeroHabitacion INT NOT NULL,
    Tipo VARCHAR(50),
    Precio DECIMAL(10, 2),
    Estado INT DEFAULT 1,
    FechaRegistro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (IDCabana) REFERENCES cabanas(IDCabana) ON DELETE CASCADE,
    UNIQUE KEY unique_cabana_numero (IDCabana, NumeroHabitacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar datos de prueba
INSERT INTO clientes (NroDocumento, Nombre, Apellido, Email, Telefono, Estado) VALUES
('1001', 'Juan', 'Pérez', 'juan@example.com', '3101234567', 1),
('1002', 'María', 'García', 'maria@example.com', '3109876543', 1),
('1003', 'Carlos', 'López', 'carlos@example.com', '3105555555', 1);

INSERT INTO cabanas (NombreCabana, Descripcion, CapacidadPersonas, PrecioNoche, Estado) VALUES
('Cabaña Bosque', 'Cabaña rodeada de árboles', 4, 150000, 1),
('Cabaña Lago', 'Cabaña con vista al lago', 6, 200000, 1),
('Cabaña Montaña', 'Cabaña en la cima', 2, 100000, 1);

-- Verificar que las tablas se crearon correctamente
SELECT '✅ Tablas creadas correctamente' AS resultado;
SELECT COUNT(*) as 'Clientes en BD' FROM clientes;
SELECT COUNT(*) as 'Cabañas en BD' FROM cabanas;
