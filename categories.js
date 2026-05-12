const RewardTypeService = require("../services/rewardTypeService");
const { uploadRewTypeImg } = require("../config/multer")

exports.getRewardTypesAndSub = async (req, res) => {
    try {
        const types = await RewardTypeService.getRewardTypeAndSub();
        res.status(200).json(types);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createRewardType = [uploadRewTypeImg.single('typeImg'), async (req, res) => {
    try {
        const typeData = {
            ...req.body,
            typeImg: req.file ? req.file.filename : null, // Store the filename in the database
        };

        const rewardType = await RewardTypeService.createRewardType(typeData);
        res.status(201).json(rewardType);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}];

exports.updateRewardType = [uploadRewTypeImg.single('typeImg'), async (req, res) => {
    try {
        const typeId = req.params.id;
        const typeData = {
            ...req.body,
            typeImg: req.file ? req.file.filename : null,
        };

        const rewardType = await RewardTypeService.updateRewardType(
            typeId,
            typeData
        );
        res.status(200).json(rewardType);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}];

exports.deleteRewardType = async (req, res) => {
    try {
        await RewardTypeService.deleteRewardType(req.params.id);
        res.status(204).json();
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};
