const CLAVE = "caja-diaria";
const $ = (id) => document.getElementById(id);
const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

let movimientos = cargar();
let editandoId = null;

function cargar() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(movimientos));
  } catch {
    $("error").textContent = "No se pudo guardar en este navegador.";
  }
}

// Fecha local en formato AAAA-MM-DD (toISOString usaría la hora UTC).
function hoy() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function crear(etiqueta, texto, clase) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  if (clase) elemento.className = clase;
  return elemento;
}

function boton(texto, accion) {
  const b = crear("button", texto, "secundario");
  b.type = "button";
  b.addEventListener("click", accion);
  return b;
}

function mostrar() {
  const visibles = filtrarPorFecha(movimientos, $("filtro").value)
    .slice()
    .sort((a, b) => b.fecha.localeCompare(a.fecha));

  const resumen = calcularResumen(visibles);
  for (const clave of ["ingresos", "egresos", "balance", "efectivo"]) {
    $("total-" + clave).textContent = pesos.format(resumen[clave] / 100);
  }

  $("lista").replaceChildren(
    ...visibles.map((m) => {
      const item = document.createElement("li");
      const detalle = crear("div", "", "detalle");
      const fecha = m.fecha.split("-").reverse().join("/");
      detalle.append(crear("span", m.concepto), crear("small", `${fecha} · ${m.medio}`));
      const esIngreso = m.tipo === "ingreso";
      const monto = crear(
        "strong",
        (esIngreso ? "+ " : "- ") + pesos.format(m.centavos / 100),
        esIngreso ? "positivo" : "negativo"
      );
      item.append(detalle, monto, boton("Editar", () => editar(m)), boton("Borrar", () => borrar(m)));
      return item;
    })
  );
  $("vacio").hidden = visibles.length > 0;
}

function editar(m) {
  editandoId = m.id;
  for (const campo of ["tipo", "concepto", "medio", "fecha"]) $(campo).value = m[campo];
  $("monto").value = m.centavos / 100;
  $("titulo-form").textContent = "Editar movimiento";
  $("guardar").textContent = "Guardar cambios";
  $("cancelar").hidden = false;
  $("concepto").focus();
}

function limpiarFormulario() {
  editandoId = null;
  $("formulario").reset();
  $("fecha").value = hoy();
  $("error").textContent = "";
  $("titulo-form").textContent = "Nuevo movimiento";
  $("guardar").textContent = "Agregar";
  $("cancelar").hidden = true;
}

function borrar(m) {
  if (!confirm(`¿Borrar "${m.concepto}"?`)) return;
  movimientos = movimientos.filter((x) => x.id !== m.id);
  if (editandoId === m.id) limpiarFormulario();
  guardar();
  mostrar();
}

$("formulario").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const concepto = $("concepto").value.trim();
  const centavos = aCentavos($("monto").value);
  if (!concepto || centavos <= 0) {
    $("error").textContent = "Completá el concepto y un monto mayor a cero.";
    return;
  }

  const movimiento = {
    id: editandoId ?? Date.now(),
    tipo: $("tipo").value,
    concepto,
    centavos,
    medio: $("medio").value,
    fecha: $("fecha").value,
  };
  movimientos = editandoId === null
    ? [...movimientos, movimiento]
    : movimientos.map((m) => (m.id === editandoId ? movimiento : m));

  // Muestra el día del movimiento recién guardado.
  if ($("filtro").value) $("filtro").value = movimiento.fecha;
  limpiarFormulario();
  guardar();
  mostrar();
});

$("cancelar").addEventListener("click", limpiarFormulario);
$("filtro").addEventListener("change", mostrar);
$("ver-todo").addEventListener("click", () => {
  $("filtro").value = "";
  mostrar();
});

$("exportar").addEventListener("click", () => {
  const csv = generarCSV(filtrarPorFecha(movimientos, $("filtro").value));
  // El BOM (\uFEFF) hace que Excel lea bien los acentos.
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "caja.csv";
  enlace.click();
  URL.revokeObjectURL(url);
});

$("fecha").value = hoy();
$("filtro").value = hoy();
mostrar();
