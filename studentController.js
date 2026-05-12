const RewardPointsHistoryService = require("../services/rewardPointsHistoryService");

exports.addRewardPointsHistory = async (req, res) => {
  const { studentId, rewardId, updatedBy } =
    req.body;
  try {
    const rewardPointsHistory =
      await RewardPointsHistoryService.createRewardPointsHistory(
        studentId,
        rewardId,
        updatedBy
      );
    res.status(201).json(rewardPointsHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRewardPointsHistory = async (req, res) => {
  const { studentId } = req.params;
  try {
    const rewardPointsHistory =
      await RewardPointsHistoryService.getRewardPointsHistory(studentId);
    res.status(200).json(rewardPointsHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRewardPointsHistory = async (req, res) => {
  try {
    const rewardPointsHistory =
      await RewardPointsHistoryService.getAllRewardPointsHistory();
    res.status(200).json(rewardPointsHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
