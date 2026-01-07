-- ESQUEMA DE TABLAS --

CREATE TABLE sucursal (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE bodega (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    sucursal_id INT REFERENCES sucursal(id) ON DELETE CASCADE
);

CREATE TABLE producto (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(50) UNIQUE NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT
);

CREATE TABLE producto_bodega (
    producto_id INT REFERENCES producto(id) ON DELETE CASCADE,
    bodega_id INT REFERENCES bodega(id) ON DELETE CASCADE,
    PRIMARY KEY (producto_id, bodega_id)
);

CREATE TABLE moneda (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
);

CREATE TABLE producto_moneda (
    producto_id INT REFERENCES producto(id) ON DELETE CASCADE,
    moneda_id INT REFERENCES moneda(id) ON DELETE CASCADE,
    precio DECIMAL(10, 2) NOT NULL,
    PRIMARY KEY (producto_id, moneda_id)
);

CREATE TABLE material (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE producto_material (
    producto_id INT REFERENCES producto(id) ON DELETE CASCADE,
    material_id INT REFERENCES material(id) ON DELETE CASCADE,
    PRIMARY KEY (producto_id, material_id)
);

-- INSERTS --
INSERT INTO sucursal (nombre) VALUES 
('Sucursal 1'), 
('Sucursal 2');

INSERT INTO bodega (nombre, sucursal_id) VALUES
('Bodega 1', 1),
('Bodega 2', 1),
('Bodega 3', 2),
('Bodega 4', 2);

INSERT INTO moneda (nombre) VALUES
('DÓLAR'),
('PESO CHILENO'),
('EURO'),
('LIBRA ESTERLINA');

INSERT INTO material (nombre) VALUES
('Plástico'),
('Metal'),
('Madera'),
('Vidrio'),
('Textil');
