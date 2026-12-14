const { calcularTotal, validarStock, crearPedido } = require('../../src/services/pedidoService');
const pedidosRepository = require('../../src/repositories/pedidosRepository');
const { validarProducto } = require('../../src/services/productosService');
const { agruparMenu } = require('../../src/services/menuService');
const { validarHorario } = require('../../src/services/horariosService');
const AppError = require('../../src/utils/AppError');
const errorHandler = require('../../src/middlewares/errorHandler');

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Pruebas unitarias obligatorias ACA (PA-01 a PA-03)', () => {
  test('PA-01: el total del pedido se calcula correctamente en el servidor', () => {
    const items = [
      { precio: 1500, cantidad: 2 },
      { precio: 3000, cantidad: 1 },
    ];
    expect(calcularTotal(items)).toBe(6000);
  });

  test('PA-02: un pedido con cantidad mayor al stock es rechazado sin alterar el inventario', () => {
    const producto = { nombre: 'Pan de bono', stock: 3 };
    let errorCapturado;
    try {
      validarStock(producto, 5);
    } catch (err) {
      errorCapturado = err;
    }

    expect(errorCapturado).toBeInstanceOf(AppError);
    expect(errorCapturado.status).toBe(400);
    expect(errorCapturado.message).toMatch(/Stock insuficiente/);
    expect(producto.stock).toBe(3);
  });

  test('PA-03: un error inesperado responde 500 con formato estándar { error, mensaje }', () => {
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    try {
      errorHandler(new Error('falló la conexión interna'), {}, res, () => {});

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Error interno',
        mensaje: 'Ocurrió un error inesperado en el servidor',
      });

      const payload = res.json.mock.calls[0][0];
      expect(Object.keys(payload).sort()).toEqual(['error', 'mensaje']);
      expect(payload.mensaje).not.toContain('falló la conexión interna');
      expect(payload.stack).toBeUndefined();
    } finally {
      consoleSpy.mockRestore();
    }
  });
});

describe('Pruebas unitarias de apoyo (validaciones y menú)', () => {
  test('calcularTotal maneja arreglo vacío, precios decimales como texto (NUMERIC) y redondeo', () => {
    expect(calcularTotal([])).toBe(0);
    expect(
      calcularTotal([
        { precio: '4500.50', cantidad: 2 },
        { precio: '1999.50', cantidad: 1 },
      ]),
    ).toBe(11000.5);
    expect(
      calcularTotal([
        { precio: 0.1, cantidad: 1 },
        { precio: 0.2, cantidad: 1 },
      ]),
    ).toBe(0.3);
  });

  test('crearPedido hace ROLLBACK y no confirma la transacción cuando falla el stock de un producto', async () => {
    const client = {
      query: jest.fn().mockResolvedValue({}),
      release: jest.fn(),
    };

    jest.spyOn(pedidosRepository, 'obtenerClient').mockResolvedValue(client);
    jest
      .spyOn(pedidosRepository, 'buscarProductoParaActualizar')
      .mockResolvedValueOnce({
        id: 1,
        nombre: 'Pan de bono',
        precio: '4500.00',
        stock: 10,
        disponible: true,
      })
      .mockResolvedValueOnce({
        id: 2,
        nombre: 'Croissant',
        precio: '6000.00',
        stock: 2,
        disponible: true,
      });

    jest.spyOn(pedidosRepository, 'descontarStock').mockResolvedValue();
    const crearPedidoRepoSpy = jest.spyOn(pedidosRepository, 'crearPedido').mockResolvedValue({});
    const crearDetalleRepoSpy = jest
      .spyOn(pedidosRepository, 'crearDetallePedido')
      .mockResolvedValue();

    let errorCapturado;
    try {
      await crearPedido(5, [
        { producto_id: 1, cantidad: 2 },
        { producto_id: 2, cantidad: 5 },
      ]);
    } catch (err) {
      errorCapturado = err;
    }

    expect(errorCapturado).toBeInstanceOf(AppError);
    expect(errorCapturado.status).toBe(400);
    expect(errorCapturado.message).toMatch(/Stock insuficiente de Croissant: quedan 2/);
    expect(client.query).toHaveBeenCalledWith('BEGIN');
    expect(client.query).toHaveBeenCalledWith('ROLLBACK');
    expect(client.query).not.toHaveBeenCalledWith('COMMIT');
    expect(crearPedidoRepoSpy).not.toHaveBeenCalled();
    expect(crearDetalleRepoSpy).not.toHaveBeenCalled();
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  test('validarStock permite cantidades menores o iguales al stock disponible', () => {
    const producto = { nombre: 'Croissant', stock: 10 };
    expect(() => validarStock(producto, 10)).not.toThrow();
    expect(() => validarStock(producto, 1)).not.toThrow();
  });

  test('errorHandler formatea AppError 400 y SyntaxError de JSON malformado', () => {
    const res1 = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    errorHandler(new AppError(400, 'El precio debe ser mayor a 0'), {}, res1, () => {});
    expect(res1.status).toHaveBeenCalledWith(400);
    expect(res1.json).toHaveBeenCalledWith({
      error: 'Solicitud inválida',
      mensaje: 'El precio debe ser mayor a 0',
    });

    const res2 = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const syntaxErr = new SyntaxError('Unexpected token');
    syntaxErr.status = 400;
    syntaxErr.body = '{malformed';
    errorHandler(syntaxErr, {}, res2, () => {});
    expect(res2.status).toHaveBeenCalledWith(400);
    expect(res2.json).toHaveBeenCalledWith({
      error: 'Solicitud inválida',
      mensaje: 'El cuerpo JSON no es válido',
    });
  });

  test('validarProducto rechaza precio negativo, stock negativo y campos obligatorios vacíos', () => {
    const errores = validarProducto({ nombre: '  ', precio: -100, stock: -1, categoria: '' });
    expect(errores.length).toBe(4);

    const sinErrores = validarProducto({
      nombre: 'Hogaza de masa madre',
      precio: 18000,
      stock: 12,
      categoria: 'Panes',
      disponible: true,
    });
    expect(sinErrores).toEqual([]);
  });

  test('agruparMenu agrupa solo productos disponibles por categoría', () => {
    const resultado = agruparMenu([
      { id: 1, nombre: 'Pan de bono', categoria: 'Panes', disponible: true },
      { id: 2, nombre: 'Pan agotado', categoria: 'Panes', disponible: false },
      { id: 3, nombre: 'Café americano', categoria: 'Bebidas', disponible: true },
    ]);

    expect(Object.keys(resultado)).toEqual(['Panes', 'Bebidas']);
    expect(resultado.Panes).toHaveLength(1);
    expect(resultado.Bebidas).toHaveLength(1);
  });

  test('validarHorario rechaza cierre menor o igual a apertura y cupo no positivo', () => {
    const errores = validarHorario({
      hora_apertura: '18:00',
      hora_cierre: '08:00',
      cupo_por_franja: 0,
      activo: true,
    });
    expect(errores.length).toBeGreaterThanOrEqual(2);

    const valido = validarHorario({
      hora_apertura: '07:00',
      hora_cierre: '19:00',
      cupo_por_franja: 20,
      activo: true,
    });
    expect(valido).toEqual([]);
  });
});

