const LevelService = require("../services/levelService");

exports.createLevel = async (req, res) => {
  try {
    const level = await LevelService.createLevel(req.body);
    res.status(201).json(level);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllLevels = async (req, res) => {
  try {
    const levels = await LevelService.getAllLevels();
    res.status(200).json(levels);
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

exports.getLevelById = async (req, res) => {
  try {
    const level = await LevelService.getLevelById(req.params.id);
    res.status(200).json(level);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.updateLevel = async (req, res) => {
  try {
    const level = await LevelService.updateLevel(req.params.id, req.body);
    res.status(200).json(level);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.deleteLevel = async (req, res) => {
  try {
    await LevelService.deleteLevel(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
