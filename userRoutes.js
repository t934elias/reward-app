const express = require("express");
const pendingReward = require("../controllers/pendingRewardController");
const router = express.Router();

router.post("/pendingreward", pendingReward.addPendingReward);
router.get("/pendingreward", pendingReward.getAllRewardPointsHistory);
router.get(
    "/pendingreward/id/:studentId",
    pendingReward.getStudentPendingRewards
);
router.get(
    "/pendingreward/mobile/:studentId",
    pendingReward.getStudentPendingRewardsMobile
);
router.delete("/pendingreward/:id", pendingReward.deletePendingReward)
router.post("/pendingreward/confirm/:studentId", pendingReward.confirmPendingReward);


module.exports = router;
