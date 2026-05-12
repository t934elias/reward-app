const express = require("express");
const router = express.Router();
const privilegeController = require("../controllers/privilegeController");

router.get("/privileges", privilegeController.getAllPrivileges);
router.post("/privileges", privilegeController.createPrivilege);
router.get("/privileges/id/:id", privilegeController.getPrivilegeById);
router.put("/privileges/:id", privilegeController.updatePrivilege);
router.delete("/privileges/:id", privilegeController.deletePrivilege);
// router.get(
//   "/privileges/levelid/:id",
//   privilegeController.getPrivilegesByLevelId
// );
module.exports = router;
