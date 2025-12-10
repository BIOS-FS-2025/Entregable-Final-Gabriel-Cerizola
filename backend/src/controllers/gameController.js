import VideoGame from '../models/VideoGame.js';

// GET /api/games
export const getGames = async (req, res) => {
  try {
    const games = await VideoGame.find().sort({ createdAt: -1 });
    res.json({ ok: true, games });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

// GET /api/games/:id
export const getGameById = async (req, res) => {
  try {
    const game = await VideoGame.findById(req.params.id);
    if (!game) return res.status(404).json({ ok: false, msg: 'Juego no encontrado' });
    res.json({ ok: true, game });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

// POST /api/games
export const createGame = async (req, res) => {
  const { title, description, platform, year, genre, image, url } = req.body;

  try {
    const game = await VideoGame.create({
      title,
      description,
      platform,
      year,
      genre,
      image,
      url
    });

    res.status(201).json({ ok: true, game });
  } catch (err) {
    res.status(400).json({ ok: false, msg: err.message });
  }
};

// PUT /api/games/:id
export const updateGame = async (req, res) => {
  try {
    const updatedGame = await VideoGame.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedGame) return res.status(404).json({ ok: false, msg: 'Juego no encontrado' });
    res.json({ ok: true, game: updatedGame });
  } catch (err) {
    res.status(400).json({ ok: false, msg: err.message });
  }
};

// DELETE /api/games/:id
export const deleteGame = async (req, res) => {
  try {
    const game = await VideoGame.findById(req.params.id);
    if (!game) return res.status(404).json({ ok: false, msg: 'Juego no encontrado' });

    await game.deleteOne();
    res.json({ ok: true, msg: 'Juego eliminado' });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};