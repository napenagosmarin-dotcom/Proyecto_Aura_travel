// backend/tests/clientes.test.js

import { expect } from 'chai';
import request from 'supertest';
import app from '../src/app.js';

describe('Clientes API', () => {
    describe('POST /api/clientes', () => {
        it('debería crear un cliente válido', async () => {
            const clienteData = {
                NroDocumento: '12345678',
                Nombre: 'Juan',
                Apellido: 'Pérez',
                Correo: 'juan@example.com',
                Telefono: '123456789'
            };

            const res = await request(app)
                .post('/api/clientes')
                .send(clienteData)
                .expect(201);

            expect(res.body).to.have.property('id');
            expect(res.body.Nombre).to.equal('Juan');
        });

        it('debería rechazar cliente sin campos requeridos', async () => {
            const res = await request(app)
                .post('/api/clientes')
                .send({})
                .expect(400);

            expect(res.body).to.have.property('message');
            expect(res.body.message).to.include('Datos inválidos');
        });
    });

    describe('GET /api/clientes', () => {
        it('debería obtener lista de clientes', async () => {
            const res = await request(app)
                .get('/api/clientes')
                .expect(200);

            expect(res.body).to.be.an('array');
        });
    });
});