const express = require("express");
const app = express();
const http = require("http").Server(app);
const cors = require("cors");
const initializeSocket = require('./src/socket'); // Impor fungsi dari modul socket

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const route = require('./src/routes');

app.use(cors());

const socketIO = require('socket.io')(http, {
    cors: {
        origin: "*"
    }
});

// Panggil fungsi untuk menangani semua logika socket
initializeSocket(socketIO);

app.get("/", (req, res) => {
    res.send("<h2> Hi There </h2>");
});

// Middleware untuk menambahkan io ke req
app.use((req, res, next) => {
    req.socketIO = socketIO;
    next();
});

// Gunakan routes
app.use('/api', route);

// Middleware untuk menangani error terpusat
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({
        success: false,
        message: err.message || 'Terjadi kesalahan pada server.'
    });
});

const port = process.env.PORT || 5000;
http.listen(port, "127.0.0.1", () => console.log(` listening on ${port} `));
