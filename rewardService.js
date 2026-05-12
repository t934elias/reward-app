const db = require("../models/index");

class ActivitiesHistoryService {

  async createActivityHistory(studentId, activityId, updatedBy) {
    const transaction = await db.sequelize.transaction();

    try {
      const date = new Date();

      const activity = await db.Activity.findOne({ where: { id: activityId } }, { transaction });
      if (!activity) {
        throw new Error('Activity not found');
      }
      const pointsValue = activity.points;

      const student = await db.Student.findOne({ where: { id: studentId } }, { transaction });
      if (!student) {
        throw new Error('Student not found');
      }

      const updatedAccumulatedPoints = student.accumulatedPoints + pointsValue;
      const updatedRemainingPoints = student.remainingPoints + pointsValue;

      await student.update({
        accumulatedPoints: updatedAccumulatedPoints,
        remainingPoints: updatedRemainingPoints,
        lastActiveDate: date,
        updatedAt: date,
        updatedBy: updatedBy,
      }, { transaction });

      const activityPointsHistory = await db.ActivitiesHistory.create({
        studentId,
        pointsValue,
        activityId,
        date,
        updatedBy,
      }, { transaction });

      await transaction.commit();
      return activityPointsHistory;

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async getActivitiesHistory(studentId) {
    try {
      const pointsHistory = await db.ActivitiesHistory.findAll({
        where: { studentId },
        order: [["date", "DESC"]],
        include: [
          {
            model: db.Activity,
            as: "activityTitle",
            attributes: ['title'],
          },
          {
            model: db.User,
            as: 'updatedByName',
            attributes: ['username']
          }
        ]
      });
      return pointsHistory;
    } catch (error) {
      throw error;
    }
  }

  async getAllActivitiesHistory() {
    try {
      const pointsHistory = await db.ActivitiesHistory.findAll(
        {
          include: [
            {
              model: db.Activity,
              as: "activityTitle",
              attributes: ['title'],
            },
            {
              model: db.User,
              as: 'updatedByName',
              attributes: ['username']
            }
          ]
        }
      );
      return pointsHistory;
    } catch (error) {
      throw error;
    }
  }

  async deleteActivityHistory(actHistId) {
    const transaction = await db.sequelize.transaction();

    try {
      const activityHistory = await db.ActivitiesHistory.findByPk(actHistId, { transaction });
      if (!activityHistory) {
        throw new Error("Activity record not found");
      }

      const pointsValue = activityHistory.pointsValue;

      const student = await db.Student.findOne(
        { where: { id: activityHistory.studentId }, transaction }
      );
      if (!student) {
        throw new Error('Student not found');
      }

      const updatedAccumulatedPoints = student.accumulatedPoints - pointsValue;
      const updatedRemainingPoints = student.remainingPoints - pointsValue;

      await student.update(
        {
          accumulatedPoints: updatedAccumulatedPoints,
          remainingPoints: updatedRemainingPoints,
        },
        { transaction }
      );

      await activityHistory.destroy({ transaction });

      await transaction.commit();
      return activityHistory;
    } catch (error) {
      await transaction.rollback(); // Rollback the transaction on error
      throw error;
    }
  }



}

module.exports = new ActivitiesHistoryService();
