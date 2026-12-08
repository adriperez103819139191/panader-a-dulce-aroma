let carrito = [];

function agregar(nombre, precio) {
    let encontrado = false;

    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].nombre == nombre) {
            carrito[i].cantidad++;
            encontrado = true;
        }
    }

    if (encontrado == false) {
        let producto = {
            nombre: nombre,
            precio: precio,
            cantidad: 1
        };

        carrito.push(producto);
    }

    mostrarCarrito();
}

function mostrarCarrito() {
    let tabla = document.getElementById("carrito");
    tabla.innerHTML = "";

    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        let subtotal = carrito[i].precio * carrito[i].cantidad;
        total = total + subtotal;

        tabla.innerHTML +=
            "<tr>" +
            "<td>" + carrito[i].nombre + "</td>" +
            "<td>$" + carrito[i].precio + "</td>" +
            "<td>" + carrito[i].cantidad + "</td>" +
            "<td>$" + subtotal + "</td>" +
            "<td><button onclick='eliminar(" + i + ")'>Eliminar</button></td>" +
            "</tr>";
    }

    document.getElementById("total").innerHTML = "Total: $" + total;
}

function eliminar(indice) {
    carrito.splice(indice, 1);
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    mostrarCarrito();

    document.getElementById("tituloTicket").style.display = "none";
    document.getElementById("subtituloTicket").style.display = "none";
    document.getElementById("gracias").style.display = "none";
    document.getElementById("contenidoTicket").innerHTML = "";
    document.getElementById("totalTicket").innerHTML = "";
    document.getElementById("imprimir").style.display = "none";
}

function generarTicket() {
    if (carrito.length == 0) {
        alert("Primero agrega productos al carrito");
        return;
    }

    let contenido = "";
    let total = 0;

    contenido += "Productos comprados:<br><br>";

    for (let i = 0; i < carrito.length; i++) {
        let subtotal = carrito[i].precio * carrito[i].cantidad;
        total = total + subtotal;

        contenido +=
            carrito[i].nombre +
            " | Cantidad: " + carrito[i].cantidad +
            " | Precio: $" + carrito[i].precio +
            " | Subtotal: $" + subtotal +
            "<br><br>";
    }

    document.getElementById("tituloTicket").style.display = "block";
    document.getElementById("subtituloTicket").style.display = "block";
    document.getElementById("gracias").style.display = "block";
    document.getElementById("contenidoTicket").innerHTML = contenido;
    document.getElementById("totalTicket").innerHTML = "TOTAL A PAGAR: $" + total;
    document.getElementById("imprimir").style.display = "block";
}