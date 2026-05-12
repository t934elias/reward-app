const ActivityService = require('../services/activityService');

exports.createActivity = async (req, res) => {
  try {
    const activity = await ActivityService.createActivity(req.body);
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllActivities = async (req, res) => {
  try {
    const activities = await ActivityService.getAllActivities();
    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getActivityById = async (req, res) => {
  try {
    const activity = await ActivityService.getActivityById(req.params.id);
    res.status(200).json(activity);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.updateActivity = async (req, res) => {
  try {
    const activity = await ActivityService.updateActivity(req.params.id, req.body);
    res.status(200).json(activity);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.deleteActivity = async (req, res) => {
  try {
    await ActivityService.deleteActivity(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};


