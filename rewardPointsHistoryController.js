const PendingRewardService = require("../services/pendingRewardService");

exports.addPendingReward = async (req, res) => {
    const { studentId, rewardId } =
        req.body;
    try {
        const pendingReward =
            await PendingRewardService.createPendingReward(
                studentId, rewardId
            );
        res.status(201).json();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getStudentPendingRewards = async (req, res) => {
    const { studentId } = req.params;
    try {
        const pendingRewards =
            await PendingRewardService.getStudentPendingRewards(studentId);
        res.status(200).json(pendingRewards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getStudentPendingRewardsMobile = async (req, res) => {
    const { studentId } = req.params;
    try {
        const pendingRewards =
            await PendingRewardService.getStudentPendingRewardsMobile(studentId);
        res.status(200).json(pendingRewards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllRewardPointsHistory = async (req, res) => {
    try {
        const pendingRewards =
            await PendingRewardService.getAllPendingRewards();
        res.status(200).json(pendingRewards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deletePendingReward = async (req, res) => {
    try {
        await PendingRewardService.deletePendingReward(req.params.id);
        res.status(204).json();
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

exports.confirmPendingReward = async (req, res) => {
    const studentId = req.params.studentId;
    const { pendingRewardId, code } = req.body;
    try {
        const student = await PendingRewardService.confirmPendingReward(studentId, pendingRewardId, code);
        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};