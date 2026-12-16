# Caja Diaria

App web para registrar ingresos y egresos de un comercio. HTML, CSS y JavaScript. Incluye esquema SQLite.

## Funcionalidades

- Alta, edición y baja de movimientos
- Totales de ingresos, egresos, balance y efectivo en caja
- Filtro por día
- Exportación a CSV (compatible con Excel en español)
- Datos guardados en el navegador (localStorage)
- Diseño adaptable a celular y modo oscuro

## Tecnologías

HTML, CSS y JavaScript sin frameworks.

## Cómo usarla

Abrí `index.html` en el navegador. No requiere instalación.

## Tests

Con Node.js instalado:

```bash
node --test
```

## Limitaciones

Los datos quedan solo en el navegador donde se cargan. El efectivo en caja se calcula con los movimientos visibles: no arrastra el saldo de días anteriores.

## Posibles mejoras

- Apertura y cierre de caja con saldo inicial
- Gráfico por medio de pago
- Backend con base de datos

## Autor

Maximiliano Gomez Rodriguez · [GitHub](https://github.com/maximiliano710)
