// Pruebas de integración PA-04, PA-05 y PA-06.
// Usan Supertest (llama a la API sin levantar servidor) y simulan la base de datos con jest.mock,
// así corren en cualquier computador y en GitHub Actions sin PostgreSQL.
const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

jest.mock('../src/config/db', () => ({ query: jest.fn() }));
const pool = require('../src/config/db');
const app = require('../src/app');

process.env.JWT_SECRET = 'secreto-de-prueba';
beforeEach(() => pool.query.mockReset());

test('PA-04: login correcto devuelve 200 y token', async () => {
  const hash = await bcrypt.hash('Clave12345', 10);
  pool.query.mockResolvedValueOnce({
    rows: [{ id: 1, nombre: 'Ana', correo: 'ana@test.com', contrasena: hash, rol: 'cliente' }],
  });
  const res = await request(app).post('/api/auth/login')
    .send({ correo: 'ana@test.com', contrasena: 'Clave12345' });
  expect(res.status).toBe(200);
  expect(res.body.token).toBeDefined();
});

test('PA-05: ruta de administrador sin permiso devuelve 401 o 403', async () => {
  const tokenCliente = jwt.sign({ id: 2, rol: 'cliente' }, 'secreto-de-prueba');
  const res = await request(app).post('/api/productos')
    .set('Authorization', `Bearer ${tokenCliente}`)
    .send({ nombre: 'Pan', precio: 1000, stock: 5, categoria: 'Panes' });
  expect([401, 403]).toContain(res.status);
});

test('PA-06: una reserva fuera del horario devuelve 400', async () => {
  const token = jwt.sign({ id: 2, rol: 'cliente' }, 'secreto-de-prueba');
  // primera consulta de POST /reservas: el horario de ese día (abre 08:00, cierra 18:00)
  pool.query.mockResolvedValueOnce({
    rows: [{ dia_semana: 2, hora_apertura: '08:00', hora_cierre: '18:00', cupo_por_franja: 20, activo: true }],
  });
  const res = await request(app).post('/api/reservas')
    .set('Authorization', `Bearer ${token}`)
    .send({ fecha: '2099-01-06', hora: '03:00', num_personas: 2, notas: '' });
  expect(res.status).toBe(400);
});
