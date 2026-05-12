const express = require("express");
const activitiesHistoryController = require("../controllers/activitiesHistoryController");
const router = express.Router();

router.post(
  "/activitieshistory",
  activitiesHistoryController.addActivityHistory
);
router.get(
  "/activitieshistory",
  activitiesHistoryController.getAllActivitiesHistory
);
router.get(
  "/activitieshistory/id/:studentId",
  activitiesHistoryController.getActivityHistory
);

router.delete("/activitieshistory/:id", activitiesHistoryController.deleteActivityHistory)


module.exports = router;
