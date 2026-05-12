const db = require("../models/index");

class LevelService {
  async createLevel(levelData) {
    try {
      const level = await db.Level.create(levelData);
      return level;
    } catch (error) {
      throw error;
    }
  }

  async getAllLevels() {
    try {
      const levels = await db.Level.findAll({
        include: [
          {
            model: db.Privilege,
            as: 'privileges'
          },
          {
            model: db.User,
            as: 'updatedByName',
            attributes: ['username']
          }
        ],
      });

      if (!levels) {
        throw new Error("Level not found");
      }
      return levels;
    } catch (error) {
      throw error;
    }
  }

  async getLevelById(levelId) {
    try {
      const level = await db.Level.findByPk(levelId, {
        include: [
          {
            model: db.Privilege,
            as: 'privileges'
          },
          {
            model: db.User,
            as: 'updatedByName',
            attributes: ['username']
          }
        ],
      });
      if (!level) {
        throw new Error("Level not found");
      }

      return level;
    } catch (error) {
      throw error;
    }
  }

  async updateLevel(levelId, levelData) {
    const transaction = await db.sequelize.transaction();

    try {
      const level = await db.Level.findByPk(levelId, { transaction });
      if (!level) {
        throw new Error("Level not found");
      }
      await level.update(levelData, { transaction });

      await transaction.commit({ transaction });
      return level;

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async deleteLevel(levelId) {
    const transaction = await db.sequelize.transaction();

    try {
      const level = await db.Level.findByPk(levelId, { transaction });
      if (!level) {
        throw new Error("Level not found");
      }
      await level.destroy({ transaction });

      await transaction.commit();
      return level;

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

}

module.exports = new LevelService();
