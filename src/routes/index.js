const router = require("express").Router();
const { grafik } = require("../controllers");
module.exports = router;

/* url route */
router.post('/update-stats', (req, res) => {
    console.log("!!! DATA MASUK DARI MT5 !!!");
    console.log("Body:", req.body);
    
    res.status(200).json({ success: true });
});