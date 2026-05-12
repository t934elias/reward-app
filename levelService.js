const express = require("express");
const router = express.Router();
const rewardTypeController = require("../controllers/rewardTypeController");

router.get("/rewardType", rewardTypeController.getRewardTypesAndSub);
router.post("/rewardType", rewardTypeController.createRewardType);
router.put("/rewardType/:id", rewardTypeController.updateRewardType);
router.delete("/rewardType/:id", rewardTypeController.deleteRewardType);

module.exports = router;
