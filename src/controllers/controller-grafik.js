const { get } = require('http');
const chatService = require('../services/service-grafik');

module.exports = {
    async getGrafik(req, res, next) {
        try {
            // 1. Ambil API Key dari header (sesuai InpApiKey di MQ5)
            const apiKey = req.headers['x-api-key'];
            const SECRET_KEY = "SECRET_KEY_KAMU"; // Samakan dengan di MQ5

            if (apiKey !== SECRET_KEY) {
                console.log("Unauthorized: API Key Salah");
                return res.status(403).json({ success: false, message: "Forbidden" });
            }

            // 2. Ambil data dari body (JSON yang dikirim MQ5)
            const { acc_id, data } = req.body;

            console.log(`Update dari Akun: ${acc_id}`, data);

            // 3. Kirim ke Dashboard secara Real-time via Socket.io
            if (req.socketIO) {
                req.socketIO.emit('update_data', { acc_id, ...data });
            }

            // 4. Kirim respon balik ke MQ5 (Status 200)
            res.status(200).json({
                success: true,
                message: "Data received"
            });
        } catch (error) {
            // Teruskan error ke middleware error handler
            next(error);
        }
    },
}