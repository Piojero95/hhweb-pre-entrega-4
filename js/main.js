// =============================================
// COTIZADOR MUNI WORK - Pre-Entrega 4: Arrays
// =============================================

// ---------- DATOS: EL CATÁLOGO ----------

// Array con los productos que se pueden cotizar.
// Arranca con 5 elementos y se va actualizando más abajo.
const productosDisponibles = ['campera', 'pantalon', 'botas', 'guantes', 'casco'];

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
  } else if (producto === 'jardinero') {
    return 110000;
  } else if (producto === 'botas') {
    return 90000;
  } else if (producto === 'buzo') {
    return 70000;
  } else if (producto === 'chaleco') {
    return 45000;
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

// 6) SALIDA - Función declarada que recorre el array con for...of.
// Arma un texto con un producto por línea y lo muestra.
function listarCatalogo(lista) {
  let listado = '--- Catálogo disponible ---\n';

  for (const articulo of lista) {
    listado = listado + 'Producto: ' + articulo + '\n';
  }

  listado = listado + 'Total: ' + lista.length + ' productos';
  mostrarMensaje(listado);
}

// ---------- ACTUALIZACIÓN DEL CATÁLOGO ----------

// pop: el casco se quedó sin stock. Sale el último elemento y lo guardamos.
const eliminado = productosDisponibles.pop();
console.log('Se ha eliminado el elemento: ' + eliminado);

// push: ingresó un producto nuevo, va al final de la lista.
productosDisponibles.push('chaleco');
console.log('Se agregó al final: chaleco');

// unshift: el buzo es la novedad de la temporada, va primero.
productosDisponibles.unshift('buzo');
console.log('Se agregó al principio: buzo');

// splice: el pantalón se reemplaza por el jardinero.
// Primero buscamos en qué índice está y después lo reemplazamos.
const posicionPantalon = productosDisponibles.indexOf('pantalon');
productosDisponibles.splice(posicionPantalon, 1, 'jardinero');
console.log('En la posición ' + posicionPantalon + ' el pantalon se reemplazó por jardinero');

// ---------- PROGRAMA PRINCIPAL ----------

// Todo el programa queda dentro de una función, para poder decidir cuándo arranca.
function iniciarCotizador() {
  let total = 0;

  mostrarMensaje('Bienvenido al cotizador de Muni Work.');
  listarCatalogo(productosDisponibles);

  let producto = pedirProducto(
    'Ingrese el producto que quiere cotizar. (Escriba ESC para salir)',
  );

  // El ciclo sigue mientras el usuario no escriba ESC ni toque "Cancelar" (prompt devuelve null).
  while (producto !== 'ESC' && producto !== null) {
    // includes: verificamos si el producto está en el catálogo.
    if (productosDisponibles.includes(producto)) {
      // indexOf: informamos en qué posición del catálogo está.
      const posicion = productosDisponibles.indexOf(producto);
      console.log('"' + producto + '" está en el catálogo, en la posición ' + posicion);

      const precio = obtenerPrecio(producto);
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
      'Ingrese otro producto. (Escriba ESC para salir)',
    );
  }

  mostrarMensaje('Cotización terminada. El total a pagar es: $' + total);
}

// El cotizador arranca recién cuando la página terminó de cargar (evento 'load').
// Si arrancara antes, mientras se cargan los videos de YouTube de la página,
// Chrome cierra solas las ventanas de prompt y alert y no deja escribir.
window.addEventListener('load', iniciarCotizador);
