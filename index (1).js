const { Categories } = require("../enums/categories.js");

module.exports = (sequelize, DataTypes) => {

  const Reward = sequelize.define(
    "Reward",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      reward: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      typeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'RewardType',
          key: 'id',
        },
      },
      subTypeId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'RewardSubType',
          key: 'id',
        },
      },
      description: {
        type: DataTypes.STRING,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      category: {
        type: DataTypes.ENUM,
        values: Object.values(Categories),
      },
      sponsorLogo: {
        type: DataTypes.STRING,
      },
      levelRequiredId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Level',
          key: 'id',
        },
      },
      points: {
        type: DataTypes.INTEGER,
      },
      value: {
        type: DataTypes.STRING,
      },
      quantityAvailable: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      quantityRedeemed: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      isUnlimited: { //for special case where the qtt is unlimited
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      available: {
        type: DataTypes.VIRTUAL, // Note: VIRTUAL field not saved in DB ==>do not add in migration 
        get() {
          const av = (this.quantityAvailable > 0 || this.isUnlimited);
          return av
        },
      },
      totalQuantity: {
        type: DataTypes.VIRTUAL,
        get() {
          const qtt = this.quantityAvailable + this.quantityRedeemed;
          return qtt
        },
      },
      updatedBy: {
        type: DataTypes.INTEGER,
        references: {
          model: 'User',
          key: 'id',
        },
      }
    },
    {
      tableName: "reward",
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  );

  // Associations
  Reward.associate = (models) => {
    Reward.hasMany(models.RewardsHistory, { foreignKey: "rewardId" });
    Reward.hasMany(models.PendingReward, { foreignKey: "rewardId" });
    Reward.belongsTo(models.Level, { foreignKey: 'levelRequiredId', as: 'levelTitle', });
    Reward.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'updatedByName' })
    Reward.belongsTo(models.RewardType, { foreignKey: 'typeId', as: "type" });
    Reward.belongsTo(models.RewardSubType, { foreignKey: 'subTypeId', as: 'subType' });

  };

  return Reward;
}
