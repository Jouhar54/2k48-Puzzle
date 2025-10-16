import express from 'express';
import Score from '../models/Score.js';

const router = express.Router();

// create a score
router.post('/', async (req, res) => {
  try {
    const { name, score, boardSize } = req.body;
    const doc = new Score({ name, score, boardSize });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// top leaderboard
router.get('/top/:n?', async (req, res) => {
  const n = parseInt(req.params.n || 10, 10);
  const boardSize = req.query.boardSize ? parseInt(req.query.boardSize, 10) : undefined;
  const filter = {};
  if (boardSize) filter.boardSize = boardSize;
  const results = await Score.find(filter).sort({ score: -1 }).limit(n).lean();
  res.json(results);
});

module.exports = router;
