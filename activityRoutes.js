const ActivitiesHistory = require("./ActivitiesHistory");

module.exports = (sequelize, DataTypes) => {

  const Student = sequelize.define(
    "Student",
    {
      id: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      fullName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
      },
      major: {
        type: DataTypes.STRING,
      },
      notes: {
        type: DataTypes.STRING,
      },
      accumulatedPoints: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 10,
      },
      remainingPoints: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 10,
      },
      lastActiveDate: {
        type: DataTypes.DATE,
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
      tableName: "student",
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  );

  // Associations
  Student.associate = (models) => {
    Student.hasMany(models.RewardsHistory, { foreignKey: "studentId" });
    Student.hasMany(models.ActivitiesHistory, { foreignKey: "studentId" });
    Student.hasMany(models.PendingReward, { foreignKey: "studentId" });
    Student.belongsTo(models.User, {
      foreignKey: 'updatedBy',
      as: 'updatedByName'
    })
  };
  return Student;
}
