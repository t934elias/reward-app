const express = require("express");
const router = express.Router();
const rewardSubTypeController = require("../controllers/rewardSubTypeController");

router.post("/rewardSubType", rewardSubTypeController.createRewardSubType);
router.put("/rewardSubType/:id", rewardSubTypeController.updateRewardSubType);
router.delete("/rewardSubType/:id", rewardSubTypeController.deleteRewardSubType);

module.exports = router;
