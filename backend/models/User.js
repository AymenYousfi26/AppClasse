const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    prenom: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ['candidat', 'recruteur', 'admin'], default: 'candidat' },
    // Profil candidat
    telephone: { type: String },
    adresse: { type: String },
    competences: [{ type: String }],
    experience: { type: String },
    formation: { type: String },
    photo: { type: String },
    cv: { type: String }, // Chemin fichier CV
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash password avant sauvegarde
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Comparer password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
