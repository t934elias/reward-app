const PrivilegeService = require("../services/privilegeService");

exports.createPrivilege = async (req, res) => {
  try {
    const privilege = await PrivilegeService.createPrivilege(req.body);
    res.status(201).json(privilege);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPrivileges = async (req, res) => {
  try {
    const privileges = await PrivilegeService.getAllPrivileges();
    res.status(200).json(privileges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPrivilegeById = async (req, res) => {
  try {
    const privilege = await PrivilegeService.getPrivilegeById(req.params.id);
    res.status(200).json(privilege);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.updatePrivilege = async (req, res) => {
  try {
    const privilege = await PrivilegeService.updatePrivilege(
      req.params.id,
      req.body
    );
    res.status(200).json(privilege);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.deletePrivilege = async (req, res) => {
  try {
    await PrivilegeService.deletePrivilege(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// exports.getPrivilegesByLevelId = async (req, res) => {
//   try {
//     const privileges = await PrivilegeService.getPrivilegesByLevelId(
//       req.params.id
//     );
//     res.status(200).json(privileges);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
