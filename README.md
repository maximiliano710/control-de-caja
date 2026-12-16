# Caja Diaria

App web para registrar los ingresos y egresos de un comercio y controlar el efectivo en caja.

**Probala acá:** https://maximiliano710.github.io/control-de-caja/

## Funcionalidades

- Alta, edición y baja de movimientos
- Totales de ingresos, egresos, balance y efectivo en caja
- Filtro por día
- Exportación a CSV (compatible con Excel en español)
- Datos guardados en el navegador (localStorage)
- Diseño adaptable a celular y modo oscuro

## Tecnologías

HTML, CSS y JavaScript sin frameworks. Esquema de base de datos en SQLite.

## Cómo usarla

Descargá el repositorio y abrí `index.html` en el navegador. No requiere instalación.

## Tests

Con Node.js instalado:

```bash
node --test
```

## Base de datos

`base_de_datos.sql` define el esquema en SQLite para una futura versión con backend. Hoy la app guarda los datos en el navegador.

## Limitaciones

Los datos quedan solo en el navegador donde se cargan. El efectivo en caja se calcula con los movimientos visibles: no arrastra el saldo de días anteriores.

## Posibles mejoras

- Apertura y cierre de caja con saldo inicial
- Gráfico por medio de pago
- Backend conectado a la base de datos

## Autor

Maximiliano Gomez Rodriguez · [GitHub](https://github.com/maximiliano710)
