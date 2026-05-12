const RewardService = require("../services/rewardService");
const { uploadLogo } = require("../config/multer")

exports.createReward = [uploadLogo.single('sponsorLogo'), async (req, res) => {
  try {
    // Prepare reward data including the file's original name
    const rewardData = {
      ...req.body,
      sponsorLogo: req.file ? req.file.filename : null, // Store the filename in the database
    };

    const reward = await RewardService.createReward(rewardData);

    res.status(201).json(reward);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.log("CREATE REWARD ERROR", error);
  }
}];

exports.getAllRewards = async (req, res) => {
  try {
    const rewards = await RewardService.getAllRewards();
    res.status(200).json(rewards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRewardById = async (req, res) => {
  try {
    const reward = await RewardService.getRewardById(req.params.id);
    res.status(200).json(reward);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.updateReward = [uploadLogo.single('sponsorLogo'), async (req, res) => {
  try {
    const rewardId = req.params.id;
    const rewardData = {
      ...req.body,
      sponsorLogo: req.file ? req.file.filename : null,
    };

    const updatedReward = await RewardService.updateReward(rewardId, rewardData);
    res.status(200).json(updatedReward);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.log("UPDATE REWARD ERROR", error);
  }
}];

exports.deleteReward = async (req, res) => {
  try {
    await RewardService.deleteReward(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
