const express = require('express');
const app = express();

const PORT = 3000;
const HOST = '0.0.0.0';

app.get('/', (req, res) => {
    res.send('Servidor activo y funcionando');
});

app.get('/estado', (req, res) => {
    res.json({
        estado: 'Servidor funcionando',
        servicio: 'API comunitaria'
    });
});

const server = app.listen(PORT, HOST, () => {
    console.log('Servidor ejecutándose en puerto 3000');
});

server.on('error', (err) => {
    console.error('Error al iniciar el servidor:', err);
    process.exit(1);
});