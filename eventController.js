const ActivitiesHistoryService = require("../services/activitiesHistoryService");

exports.addActivityHistory = async (req, res) => {
  const { studentId, activityId, updatedBy } =
    req.body;
  try {
    const activityPointsHistory =
      await ActivitiesHistoryService.createActivityHistory(
        studentId,
        activityId,
        updatedBy
      );
    res.status(201).json(activityPointsHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getActivityHistory = async (req, res) => {
  const { studentId } = req.params;
  try {
    const activityPointsHistory =
      await ActivitiesHistoryService.getActivitiesHistory(studentId);
    res.status(200).json(activityPointsHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllActivitiesHistory = async (req, res) => {
  try {
    const activityPointsHistory =
      await ActivitiesHistoryService.getAllActivitiesHistory();
    res.status(200).json(activityPointsHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteActivityHistory = async (req, res) => {
  try {
    await ActivitiesHistoryService.deleteActivityHistory(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};