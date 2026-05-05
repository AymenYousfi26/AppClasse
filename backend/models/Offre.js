const mongoose = require('mongoose');

const offreSchema = new mongoose.Schema(
  {
    titre: { type: String, required: true },
    entreprise: { type: String, required: true },
    region: { type: String, required: true },
    type: { type: String, enum: ['CDI', 'CDD', 'Stage', 'Freelance'], default: 'CDI' },
    description: { type: String, required: true },
    competencesRequises: [{ type: String }],
    avantages: { type: String },
    salaire: { type: String },
    recruteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Offre', offreSchema);
