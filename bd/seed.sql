-- ============================================================================
-- Miga Madre Panadería — Datos Iniciales (Seed PostgreSQL 16)
-- Issue #20 · Contrato: bd/SPEC_BD.md
--
-- Credenciales de demostración (hashes bcrypt coste 10):
--   Admin:   admin@panaderia.com   / Admin12345
--   Cliente: cliente@panaderia.com / Cliente12345
-- ============================================================================

-- 1. Usuarios de demostración (siempre primero)
INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES
('Administrador', 'admin@panaderia.com', '$2b$10$R/BfcKQ7R69ijrgFJuXSNOJ7C8nsXUWV.JSEOh25x2OIWagDeOD0a', 'admin'),
('Cliente Demo', 'cliente@panaderia.com', '$2b$10$V9VNuXSggdbNX/OuuRnZN.G5fEpZ7Ovupz6q7Jm52C.wQ2gP2JuPi', 'cliente');

-- 2. Productos (8 productos en 4 categorías; id = 1 con stock >= 50 para pruebas Bruno 10 y 11)
INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url, disponible) VALUES
('Pan de bono', 'Queso costeño y almidón de yuca recién horneado', 1500, 50, 'Panes', '', true),
('Hogaza de masa madre', 'Trigo colombiano, 72 horas de fermentación y corteza crujiente', 18000, 25, 'Panes', '', true),
('Croissant de mantequilla', '27 capas laminadas a mano con mantequilla artesanal', 3500, 30, 'Panes', '', true),
('Pastel de pollo', 'Hojaldre dorado relleno de pollo desmechado de la casa', 4500, 20, 'Salados', '', true),
('Focaccia de romero', 'Aceite de oliva virgen, sal marina y romero fresco', 9000, 18, 'Salados', '', true),
('Torta de chocolate', 'Porción de torta húmeda de cacao colombiano', 7000, 15, 'Postres', '', true),
('Rollo de canela', 'Masa brioche suave con glaseado de queso crema y naranja', 8500, 22, 'Postres', '', true),
('Café americano', 'Espresso origen Huila tueste medio recién preparado', 3000, 100, 'Bebidas', '', true),
('Jugo de naranja', 'Jugo natural recién exprimido sin azúcar añadida', 4000, 40, 'Bebidas', '', true);

-- 3. Horarios de atención (los 7 días: 0 = domingo .. 6 = sábado)
INSERT INTO horarios (dia_semana, hora_apertura, hora_cierre, cupo_por_franja, activo) VALUES
(0, '08:00', '14:00', 20, true),
(1, '07:00', '19:00', 20, true),
(2, '07:00', '19:00', 20, true),
(3, '07:00', '19:00', 20, true),
(4, '07:00', '19:00', 20, true),
(5, '07:00', '19:00', 20, true),
(6, '08:00', '17:00', 20, true);
