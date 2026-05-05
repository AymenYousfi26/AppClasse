const express = require('express');
const router = express.Router();
const Offre = require('../models/Offre');
const { protect } = require('../middleware/auth');

// GET /api/offres — Liste toutes les offres (avec filtres)
router.get('/', protect, async (req, res) => {
  try {
    const { search, region, type } = req.query;
    const filter = { isActive: true };
    if (region) filter.region = region;
    if (type) filter.type = type;
    if (search) filter.$text = { $search: search };

    const offres = await Offre.find(filter).sort({ createdAt: -1 });
    res.json(offres);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/offres/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const offre = await Offre.findById(req.params.id);
    if (!offre) return res.status(404).json({ message: 'Offre introuvable' });
    res.json(offre);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
