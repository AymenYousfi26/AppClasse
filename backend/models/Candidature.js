const mongoose = require('mongoose');

const candidatureSchema = new mongoose.Schema(
  {
    candidat: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    offre: { type: mongoose.Schema.Types.ObjectId, ref: 'Offre', required: true },
    statut: {
      type: String,
      enum: ['En attente', 'Accepté', 'Refusé'],
      default: 'En attente',
    },
    scoreIA: { type: Number, default: null }, // Score matching IA (0-100)
    lettreMotivation: { type: String },
    cvUtilise: { type: String }, // chemin du CV soumis
  },
  { timestamps: true }
);

// Un candidat ne peut postuler qu'une fois par offre
candidatureSchema.index({ candidat: 1, offre: 1 }, { unique: true });

module.exports = mongoose.model('Candidature', candidatureSchema);
