-- Base de datos de Caja Diaria (SQLite)

CREATE TABLE IF NOT EXISTS medios_pago (
    id      INTEGER PRIMARY KEY,
    nombre  TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS movimientos (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha     TEXT    NOT NULL CHECK (fecha IS date(fecha)),
    tipo      TEXT    NOT NULL CHECK (tipo IN ('ingreso', 'egreso')),
    concepto  TEXT    NOT NULL CHECK (length(trim(concepto)) BETWEEN 1 AND 60),
    centavos  INTEGER NOT NULL CHECK (centavos > 0),
    medio_id  INTEGER NOT NULL REFERENCES medios_pago(id)
);

CREATE INDEX IF NOT EXISTS idx_movimientos_fecha ON movimientos(fecha);

INSERT OR IGNORE INTO medios_pago (id, nombre) VALUES
    (1, 'Efectivo'), (2, 'Débito'), (3, 'Crédito'), (4, 'Transferencia');

CREATE VIEW IF NOT EXISTS resumen_diario AS
SELECT fecha,
       SUM(CASE WHEN tipo = 'ingreso' THEN centavos ELSE 0 END) / 100.0 AS ingresos,
       SUM(CASE WHEN tipo = 'egreso'  THEN centavos ELSE 0 END) / 100.0 AS egresos,
       SUM(CASE WHEN tipo = 'ingreso' THEN centavos ELSE -centavos END) / 100.0 AS balance
FROM movimientos
GROUP BY fecha;
