const express = require('express');
const router = express.Router();
const Candidature = require('../models/Candidature');
const { protect, candidatOnly } = require('../middleware/auth');

// GET /api/candidatures/mes — Mes candidatures
router.get('/mes', protect, candidatOnly, async (req, res) => {
  try {
    const candidatures = await Candidature.find({ candidat: req.user._id })
      .populate('offre', 'titre entreprise region type')
      .sort({ createdAt: -1 });
    res.json(candidatures);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/candidatures — Postuler à une offre
router.post('/', protect, candidatOnly, async (req, res) => {
  try {
    const { offreId, lettreMotivation } = req.body;
    const candidature = await Candidature.create({
      candidat: req.user._id,
      offre: offreId,
      lettreMotivation,
      cvUtilise: req.user.cv,
      scoreIA: Math.floor(Math.random() * 40) + 60, // Simulé 60-100
    });
    res.status(201).json(candidature);
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: 'Vous avez déjà postulé à cette offre' });
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
