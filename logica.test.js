const test = require("node:test");
const assert = require("node:assert");
const { aCentavos, calcularResumen, filtrarPorFecha, generarCSV } = require("./logica.js");

const datos = [
  { tipo: "ingreso", concepto: "Venta", centavos: 150000, medio: "Efectivo", fecha: "2026-01-10" },
  { tipo: "ingreso", concepto: "Venta", centavos: 200000, medio: "Débito", fecha: "2026-01-11" },
  { tipo: "egreso", concepto: "=Proveedor", centavos: 50000, medio: "Efectivo", fecha: "2026-01-10" },
];

test("convierte a centavos sin errores de decimales", () => {
  assert.strictEqual(aCentavos("0.29"), 29);
  assert.strictEqual(aCentavos("abc"), 0);
});

test("calcula totales y efectivo en caja", () => {
  assert.deepStrictEqual(calcularResumen(datos), {
    ingresos: 350000, egresos: 50000, balance: 300000, efectivo: 100000,
  });
});

test("filtra por fecha", () => {
  assert.strictEqual(filtrarPorFecha(datos, "2026-01-10").length, 2);
  assert.strictEqual(filtrarPorFecha(datos, "").length, 3);
});

test("el CSV neutraliza fórmulas", () => {
  assert.ok(generarCSV(datos).includes(`"'=Proveedor"`));
});
