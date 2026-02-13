// ================= CONTROL VISUAL =================

function ocultarTodo() {
    document.getElementById("seccionProductos").style.display = "none";
    document.getElementById("seccionClientes").style.display = "none";
    document.getElementById("seccionBusqueda").style.display = "none";
}

// ================= PRODUCTOS =================

function mostrarProductos() {
    ocultarTodo();
    document.getElementById("seccionProductos").style.display = "block";

    fetch('/productos')
        .then(res => res.json())
        .then(data => {

            const contenedor = document.getElementById("productos");
            contenedor.innerHTML = "";

            data.forEach(producto => {
                contenedor.innerHTML += `
                    <div class="card">
                        <strong>${producto.nombre}</strong><br>
                        Precio: $${producto.precio}
                    </div>
                `;
            });
        });
}

// ================= CLIENTES =================

function mostrarClientes() {
    ocultarTodo();
    document.getElementById("seccionClientes").style.display = "block";

    fetch('/clientes')
        .then(res => res.json())
        .then(data => {

            const contenedor = document.getElementById("clientes");
            contenedor.innerHTML = "";

            data.forEach(cliente => {
                contenedor.innerHTML += `
                    <div class="card">
                        <strong>${cliente.nombre}</strong><br>
                        Ciudad: ${cliente.ciudad}
                    </div>
                `;
            });
        });
}

// ================= BUSCAR PRODUCTO =================

function buscarProducto() {

    const id = document.getElementById("idProducto").value;

    if (!id) return;

    ocultarTodo();
    document.getElementById("seccionBusqueda").style.display = "block";

    fetch(`/producto?id=${id}`)
        .then(res => res.json())
        .then(data => {

            const resultado = document.getElementById("resultado");
            resultado.innerHTML = "";

            if (data.mensaje) {
                resultado.innerHTML = `<div class="card">${data.mensaje}</div>`;
            } else {
                resultado.innerHTML = `
                    <div class="card">
                        <strong>${data.nombre}</strong><br>
                        Precio: $${data.precio}
                    </div>
                `;
            }
        });
}

