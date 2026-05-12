module.exports = (sequelize, DataTypes) => {
  const Level = sequelize.define(
    "Level",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      pointsRequired: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      color: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.STRING,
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
      tableName: "level",
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  );

  Level.associate = (models) => {
    Level.hasMany(models.Reward, { foreignKey: "levelRequiredId" });
    Level.hasMany(models.Privilege, { foreignKey: "levelId", as: "privileges" });
    Level.belongsTo(models.User, { foreignKey: 'updatedBy', as: "updatedByName" })
  };

  return Level;
};
