const fs = require('fs');
const path = require('path');
const handlers = require('./handlers');

function router(req, res) {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const ruta = url.pathname;

    // FRONTEND
    if (ruta === '/') {
        const filePath = path.join(__dirname, 'public', 'index.html');
        fs.readFile(filePath, (err, content) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        });
        return;
    }

    if (ruta === '/app.js') {
        const filePath = path.join(__dirname, 'public', 'app.js');
        fs.readFile(filePath, (err, content) => {
            res.writeHead(200, { 'Content-Type': 'application/javascript' });
            res.end(content);
        });
        return;
    }

    if (ruta === '/styles.css') {
        const filePath = path.join(__dirname, 'public', 'styles.css');
        fs.readFile(filePath, (err, content) => {
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(content);
        });
        return;
    }

    // API
    if (ruta === '/productos') return handlers.getProductos(req, res);
    if (ruta === '/producto') return handlers.getProductoById(req, res, url);
    if (ruta === '/clientes') return handlers.getClientes(req, res);

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ mensaje: "Ruta no encontrada" }));
}

module.exports = router;
