// Funciones puras: no tocan la página, por eso se pueden testear con Node.

// Los montos se guardan en centavos para evitar errores de decimales.
function aCentavos(valor) {
  const numero = Number(valor);
  return Number.isFinite(numero) ? Math.round(numero * 100) : 0;
}

function calcularResumen(movimientos) {
  const resumen = { ingresos: 0, egresos: 0, balance: 0, efectivo: 0 };
  for (const m of movimientos) {
    const signo = m.tipo === "ingreso" ? 1 : -1;
    if (signo === 1) resumen.ingresos += m.centavos;
    else resumen.egresos += m.centavos;
    if (m.medio === "Efectivo") resumen.efectivo += signo * m.centavos;
  }
  resumen.balance = resumen.ingresos - resumen.egresos;
  return resumen;
}

function filtrarPorFecha(movimientos, fecha) {
  return fecha ? movimientos.filter((m) => m.fecha === fecha) : movimientos;
}

function generarCSV(movimientos) {
  const celda = (valor) => {
    let texto = String(valor);
    // Evita que Excel interprete un texto como fórmula.
    if (/^[=+\-@]/.test(texto)) texto = "'" + texto;
    return '"' + texto.replace(/"/g, '""') + '"';
  };
  const filas = movimientos.map((m) =>
    [m.fecha, m.tipo, m.concepto, m.medio, (m.centavos / 100).toFixed(2).replace(".", ",")]
      .map(celda)
      .join(";")
  );
  return ["Fecha;Tipo;Concepto;Medio;Monto", ...filas].join("\r\n");
}

if (typeof module !== "undefined") {
  module.exports = { aCentavos, calcularResumen, filtrarPorFecha, generarCSV };
}
