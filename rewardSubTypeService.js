const db = require("../models/index");

class ActivityService {
  async createActivity(activityData) {
    try {
      const activity = await db.Activity.create(activityData);
      return activity;
    } catch (error) {
      throw error;
    }
  }

  async getAllActivities() {
    try {
      const activities = await db.Activity.findAll(
        {
          include: [
            {
              model: db.Event,
              as: 'events'
            },
            {
              model: db.User,
              as: 'updatedByName',
              attributes: ['username']
            }
          ],
        }
      );

      if (!activities) {
        throw new Error('Activity not found');
      }

      return activities;
    } catch (error) {
      throw error;
    }
  }

  async getActivityById(activityId) {
    try {
      const activity = await db.Activity.findByPk(activityId, {
        include: [
          {
            model: db.Events,
            as: 'events'
          },
          {
            model: db.User,
            as: 'updatedByName',
            attributes: ['username']
          }
        ],
      });
      if (!activity) {
        throw new Error('Activity not found');
      }
      return activity;
    } catch (error) {
      throw error;
    }
  }

  async updateActivity(activityId, activityData) {
    const transaction = await db.sequelize.transaction();

    try {
      const activity = await db.Activity.findByPk(activityId, { transaction });
      if (!activity) {
        throw new Error('Activity not found');
      }
      await activity.update(activityData, { transaction });

      await transaction.commit();
      return activity;

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async deleteActivity(activityId) {
    const transaction = await db.sequelize.transaction();

    try {
      const activity = await db.Activity.findByPk(activityId, { transaction });
      if (!activity) {
        throw new Error('Activity not found');
      }
      await activity.destroy({ transaction });

      await transaction.commit();
      return activity;

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

module.exports = new ActivityService();
