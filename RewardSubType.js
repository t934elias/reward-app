module.exports = (sequelize, DataTypes) => {
    const Event = sequelize.define(
        "Event",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            activityId: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'Activity',
                    key: 'id',
                },
            },
            event: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            location: {
                type: DataTypes.STRING,
            },
            date: {
                type: DataTypes.DATE,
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
            tableName: "event",
            timestamps: true,
            createdAt: false,
            updatedAt: true,
        }
    );

    Event.associate = (models) => {
        Event.belongsTo(models.Activity, { foreignKey: "activityId", as: 'activityTitle' });
        Event.belongsTo(models.User, { foreignKey: 'updatedBy', as: "updatedByName" })
    };

    return Event;
}