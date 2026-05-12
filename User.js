module.exports = (sequelize, DataTypes) => {
  const Privilege = sequelize.define(
    "Privilege",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      levelId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Level',
          key: 'id',
        },
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      office: {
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
      tableName: "privilege",
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  );

  Privilege.associate = (models) => {
    Privilege.belongsTo(models.Level, { foreignKey: "levelId", as: 'levelTitle' });
    Privilege.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'updatedByName' })
  };

  return Privilege;
}