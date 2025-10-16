import mongoose from 'mongoose';

const ScoreSchema = new mongoose.Schema({
  name: { type: String, default: 'Anonymous' },
  score: { type: Number, required: true },
  boardSize: { type: Number, default: 4 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Score', ScoreSchema);
