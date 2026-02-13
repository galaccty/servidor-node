// ================= PRODUCTOS =================

const productos = [
{ id: 1, nombre: "Moto Yamaha R15", precio: 18500000 },
{ id: 2, nombre: "Moto Pulsar NS200", precio: 16500000 },
{ id: 3, nombre: "Moto AKT NKD 125", precio: 7800000 },
{ id: 4, nombre: "Carro Mazda 3", precio: 58000000 },
{ id: 5, nombre: "Carro Chevrolet Onix", precio: 49000000 },
{ id: 6, nombre: "Moto Honda CB190R", precio: 14200000 },
{ id: 7, nombre: "Carro Renault Logan", precio: 43000000 },
{ id: 8, nombre: "Moto Suzuki Gixxer", precio: 13500000 },
{ id: 9, nombre: "Carro Kia Picanto", precio: 39000000 },
{ id: 10, nombre: "Carro Toyota Corolla", precio: 72000000 }
];

// ================= CLIENTES =================

const clientes = [
{ id: 1, nombre: "Juan Pérez", ciudad: "Bogotá" },
{ id: 2, nombre: "Laura Gómez", ciudad: "Medellín" },
{ id: 3, nombre: "Carlos Ruiz", ciudad: "Cali" },
{ id: 4, nombre: "Ana Martínez", ciudad: "Barranquilla" },
{ id: 5, nombre: "David Torres", ciudad: "Cartagena" },
{ id: 6, nombre: "Sofía López", ciudad: "Bucaramanga" },
{ id: 7, nombre: "Andrés Díaz", ciudad: "Pereira" },
{ id: 8, nombre: "Valentina Rojas", ciudad: "Manizales" },
{ id: 9, nombre: "Miguel Herrera", ciudad: "Ibagué" },
{ id: 10, nombre: "Camila Castro", ciudad: "Santa Marta" }
];

// ================= RUTAS =================

exports.getProductos = (req, res) => {
    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(productos));
    }
};

exports.getClientes = (req, res) => {
    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(clientes));
    }
};

exports.getProductoById = (req, res, url) => {
    if (req.method === 'GET') {
        const id = parseInt(url.searchParams.get("id"));
        const producto = productos.find(p => p.id === id);

        if (producto) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(producto));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ mensaje: "Producto no encontrado" }));
        }
    }
};
