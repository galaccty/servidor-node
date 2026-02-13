const server = require('./server');

const PORT = 5000;

server.listen(PORT, () => {
    console.log(`Servidor ejecutándose correctamente en puerto ${PORT}`);
});
