const { Role } = require("../enums/roles");

module.exports = (sequelize, DataTypes) => {

  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      fullName: {
        type: DataTypes.STRING,
      },
      username: {
        type: DataTypes.STRING,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
      },
      role: {
        type: DataTypes.ENUM,
        values: Object.values(Role),
      },
    },
    {
      tableName: "user",
      timestamps: false,
    }
  );

  // Associations
  User.associate = (models) => {
    User.hasMany(models.Student, { foreignKey: "updatedBy" });
    User.hasMany(models.Reward, { foreignKey: "updatedBy" });
    User.hasMany(models.PendingReward, { foreignKey: "updatedBy" });
    User.hasMany(models.ActivitiesHistory, { foreignKey: "updatedBy" });
    User.hasMany(models.RewardsHistory, { foreignKey: "updatedBy" });
  };

  return User;
}