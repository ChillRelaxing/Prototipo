-- LIMPIEZA PREVIA (Opcional: borra todo si existía para empezar de cero)
DROP TABLE IF EXISTS detalle_ventas CASCADE;
DROP TABLE IF EXISTS ventas CASCADE;
DROP TABLE IF EXISTS productos CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;
DROP TYPE IF EXISTS tipo_plan CASCADE;

-- 1. Crear el Tipo de Dato para la Suscripción (Enum)
-- Define los planes: Básico, Intermedio, Avanzado (Fuente: Plan de Producción)
CREATE TYPE tipo_plan AS ENUM ('Basico', 'Intermedio', 'Avanzado');

-- 2. Tabla Usuarios (Dueños de Tienda)
CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre_negocio VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    plan_suscripcion tipo_plan DEFAULT 'Basico',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabla Productos (Inventario)
CREATE TABLE productos (
    id_producto SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio_venta NUMERIC(10, 2) NOT NULL,
    costo_compra NUMERIC(10, 2) NOT NULL,
    stock_actual INT NOT NULL DEFAULT 0,
    stock_minimo INT DEFAULT 5,
    CONSTRAINT fk_usuario_producto
        FOREIGN KEY (id_usuario) 
        REFERENCES usuarios(id_usuario)
        ON DELETE CASCADE
);

-- 4. Tabla Ventas (Cabecera)
CREATE TABLE ventas (
    id_venta SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_venta NUMERIC(10, 2) NOT NULL,
    metodo_pago VARCHAR(50) DEFAULT 'Efectivo',
    CONSTRAINT fk_usuario_venta
        FOREIGN KEY (id_usuario) 
        REFERENCES usuarios(id_usuario)
        ON DELETE CASCADE
);

-- 5. Tabla Detalle de Ventas
CREATE TABLE detalle_ventas (
    id_detalle SERIAL PRIMARY KEY,
    id_venta INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario NUMERIC(10, 2) NOT NULL,
    subtotal NUMERIC(10, 2) NOT NULL,
    CONSTRAINT fk_venta_detalle
        FOREIGN KEY (id_venta) 
        REFERENCES ventas(id_venta)
        ON DELETE CASCADE,
    CONSTRAINT fk_producto_detalle
        FOREIGN KEY (id_producto) 
        REFERENCES productos(id_producto)
);

-- Índices para optimizar búsquedas
CREATE INDEX idx_productos_usuario ON productos(id_usuario);
CREATE INDEX idx_ventas_usuario ON ventas(id_usuario);
