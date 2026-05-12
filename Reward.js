module.exports = (sequelize, DataTypes) => {

  const ActivitiesHistory = sequelize.define(
    "ActivitiesHistory",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      pointsValue: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "Student",
          key: "id",
        },
      },
      activityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "Activity",
          key: "id",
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
      tableName: "activitiesHistory",
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  );

  // Associations
  ActivitiesHistory.associate = (models) => {
    ActivitiesHistory.belongsTo(models.Student, {
      foreignKey: "studentId",
    });
    ActivitiesHistory.belongsTo(models.Activity, {
      foreignKey: "activityId", as: "activityTitle"
    });
    ActivitiesHistory.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'updatedByName' })
  };

  return ActivitiesHistory;
};