module.exports = (sequelize, DataTypes) => {
  const Activity = sequelize.define(
    "Activity",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.STRING,
      },
      office: {
        type: DataTypes.STRING,
      },
      points: {
        type: DataTypes.INTEGER,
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
      tableName: "activity",
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  );

  Activity.associate = (models) => {
    Activity.hasMany(models.Event, { foreignKey: "activityId", as: "events" });
    Activity.hasMany(models.ActivitiesHistory, { foreignKey: 'activityId' });
    Activity.belongsTo(models.User, { foreignKey: 'updatedBy', as: "updatedByName" })
  };

  return Activity;
}
