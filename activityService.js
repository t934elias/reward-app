const express = require("express");
const rewardPointsController = require("../controllers/rewardPointsHistoryController");
const router = express.Router();

router.post("/rewardpoints", rewardPointsController.addRewardPointsHistory);
router.get("/rewardpoints", rewardPointsController.getAllRewardPointsHistory);
router.get(
  "/rewardpoints/id/:studentId",
  rewardPointsController.getRewardPointsHistory
);

module.exports = router;
