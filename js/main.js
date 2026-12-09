// =============================================
// COTIZADOR MUNI WORK - Pre-Entrega 3: Funciones
// =============================================

// ---------- FUNCIONES ----------

// 1) ENTRADA - Función declarada.
// Recibe el mensaje a mostrar y devuelve (return) lo que escribió el usuario.
function pedirProducto(mensaje) {
  return prompt(mensaje);
}

// 2) ENTRADA - Función declarada.
// Pide la cantidad de un producto y la valida: repite la pregunta
// mientras no sea un número o sea menor o igual a 0.
function pedirCantidad(producto) {
  let cantidad = Number(prompt('¿Cuántas unidades de ' + producto + ' necesita?'));

  while (isNaN(cantidad) || cantidad <= 0) {
    alert('Cantidad inválida. Ingrese un número mayor a 0.');
    cantidad = Number(prompt('¿Cuántas unidades de ' + producto + ' necesita?'));
  }

  return cantidad;
}

// 3) PROCESAMIENTO - Función declarada.
// Recibe el nombre del producto y devuelve su precio.
// Si el producto no existe, devuelve 0.
function obtenerPrecio(producto) {
  if (producto === 'campera') {
    return 150000;
  } else if (producto === 'botas') {
    return 90000;
  } else if (producto === 'guantes') {
    return 25000;
  } else {
    return 0;
  }
}

// 4) PROCESAMIENTO - Función flecha.
// Proceso simple: multiplica precio por cantidad y devuelve el resultado.
// Al tener una sola línea, el return es implícito (no hace falta escribirlo).
const calcularSubtotal = (precio, cantidad) => precio * cantidad;

// 5) SALIDA - Función expresada (guardada en una constante).
// Muestra el mismo mensaje en un alert y en la consola.
const mostrarMensaje = function (mensaje) {
  alert(mensaje);
  console.log(mensaje);
};

// ---------- PROGRAMA PRINCIPAL ----------

let total = 0;

mostrarMensaje('Bienvenido al cotizador de Muni Work.');

let producto = pedirProducto(
  'Ingrese el producto: campera, botas o guantes. (Escriba ESC para salir)',
);

// El ciclo sigue mientras el usuario no escriba ESC ni toque "Cancelar" (prompt devuelve null).
while (producto !== 'ESC' && producto !== null) {
  const precio = obtenerPrecio(producto);

  if (precio > 0) {
    const cantidad = pedirCantidad(producto);
    const subtotal = calcularSubtotal(precio, cantidad);

    total = total + subtotal;

    mostrarMensaje(
      'Agregaste ' +
        cantidad +
        ' ' +
        producto +
        '. Subtotal: $' +
        subtotal +
        '. Total acumulado: $' +
        total,
    );
  } else {
    mostrarMensaje('No tenemos el producto "' + producto + '".');
  }

  producto = pedirProducto(
    'Ingrese otro producto: campera, botas o guantes. (Escriba ESC para salir)',
  );
}

mostrarMensaje('Cotización terminada. El total a pagar es: $' + total);
