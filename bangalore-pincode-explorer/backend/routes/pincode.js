const express = require('express');
const router = express.Router();
const pincodeController = require('../controllers/pincodeController');

// GET /api/pincode/:pincode
router.get('/pincode/:pincode', async (req, res) => {
    const { pincode } = req.params;

    // Validate 6-digit numeric pincode
    if (!/^\d{6}$/.test(pincode)) {
        return res.status(400).json({ error: "Invalid pincode format" });
    }

    try {
        const results = await pincodeController.getByPincode(pincode);
        if (results && results.length > 0) {
            return res.status(200).json(results);
        } else {
            return res.status(404).json({ error: "No data found for this pincode" });
        }
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
});

// GET /api/area/:areaname
router.get('/area/:areaname', async (req, res) => {
    const { areaname } = req.params;

    try {
        const results = await pincodeController.getByArea(areaname);
        if (results && results.length > 0) {
            return res.status(200).json(results);
        } else {
            return res.status(404).json({ error: "No Bangalore areas found" });
        }
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;
