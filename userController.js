const RewardSubTypeService = require("../services/rewardSubTypeService");

exports.createRewardSubType = async (req, res) => {
    try {
        const rewardSubType = await RewardSubTypeService.createRewardSubType(req.body);
        res.status(201).json(rewardSubType);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateRewardSubType = async (req, res) => {
    try {
        const rewardSubType = await RewardSubTypeService.updateRewardSubType(
            req.params.id,
            req.body
        );
        res.status(200).json(rewardSubType);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.deleteRewardSubType = async (req, res) => {
    try {
        await RewardSubTypeService.deleteRewardSubType(req.params.id);
        res.status(204).json();
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

