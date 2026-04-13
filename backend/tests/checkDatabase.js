#!/usr/bin/env node

/**
 * 🔍 Script de Verificación de Conexión a BD
 * 
 * Uso: node tests/checkDatabase.js
 * 
 * Este script verifica:
 * 1. Conexión a la base de datos
 * 2. Estructura de la tabla clientes
 * 3. Mapeo correcto de campos (Email <-> Correo)
 * 4. Datos de ejemplo
 */

import 'dotenv/config';
import pool from '../src/config/db.js';

console.log('\n🔍 Verificando conexión a Base de Datos...\n');

async function checkDatabase() {
    try {
        // 1. Conectar a la BD
        console.log('1️⃣ Intentando conectar a la BD...');
        const connection = await pool.getConnection();
        console.log('✅ Conexión exitosa a:', process.env.DB_NAME);
        connection.release();

        // 2. Verificar estructura de la tabla
        console.log('\n2️⃣ Verificando estructura de tabla "clientes"...');
        const [columns] = await pool.query('DESCRIBE clientes');
        
        console.log('📋 Columnas encontradas:');
        columns.forEach(col => {
            console.log(`   - ${col.Field} (${col.Type}) ${col.Null === 'NO' ? '⚠️ NOT NULL' : '✅ NULLABLE'}`);
        });

        // 3. Verificar si existe la columna Email o Correo
        const hasEmail = columns.some(col => col.Field === 'Email');
        const hasCorreo = columns.some(col => col.Field === 'Correo');

        console.log('\n3️⃣ Verificando mapeo de campos:');
        if (hasEmail) {
            console.log('✅ Columna "Email" encontrada en la BD');
            console.log('   → El frontend usa "Correo" que SE MAPEA a "Email"');
        } else if (hasCorreo) {
            console.log('⚠️ Columna "Correo" encontrada en la BD');
            console.log('   → No requiere mapeo, pero el modelo lo hace de todas formas');
        } else {
            console.log('❌ ERROR: Ni "Email" ni "Correo" fueron encontrados');
            console.log('   → Revisa la estructura de tu tabla');
        }

        // 4. Contar registros
        console.log('\n4️⃣ Contando registros...');
        const [countResult] = await pool.query('SELECT COUNT(*) as total FROM clientes');
        console.log(`📊 Total de clientes en BD: ${countResult[0].total}`);

        // 5. Mostrar primeros 3 clientes
        if (countResult[0].total > 0) {
            console.log('\n5️⃣ Primeros 3 clientes:');
            const [clientes] = await pool.query('SELECT * FROM clientes LIMIT 3');
            clientes.forEach((cliente, idx) => {
                console.log(`\n   Cliente #${idx + 1}:`);
                console.log(`   - ID: ${cliente.IDCliente}`);
                console.log(`   - Nombre: ${cliente.Nombre} ${cliente.Apellido}`);
                console.log(`   - Documento: ${cliente.NroDocumento}`);
                console.log(`   - Email: ${cliente.Email}`);
                console.log(`   - Teléfono: ${cliente.Telefono}`);
            });
        }

        console.log('\n✅ Verificación completada exitosamente\n');

    } catch (error) {
        console.error('\n❌ ERROR:', error.message);
        console.error('\n📝 Causas posibles:');
        console.error('   1. El servidor MySQL no está corriendo');
        console.error('   2. Las credenciales en .env son incorrectas');
        console.error('   3. La base de datos no existe');
        console.error('   4. La tabla "clientes" no existe');
        console.error('\n🔧 Soluciones:');
        console.error('   1. Verifica que MySQL esté corriendo');
        console.error('   2. Revisa el archivo .env');
        console.error('   3. Crea la base de datos: CREATE DATABASE los_masones;');
        console.error('   4. Importa el SQL con la estructura de tablas\n');
        process.exit(1);
    }

    process.exit(0);
}

checkDatabase();
