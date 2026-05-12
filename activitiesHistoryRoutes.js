module.exports = (sequelize, DataTypes) => {
    const RewardType = sequelize.define(
        'RewardType',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            typeImg: {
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
            tableName: "rewardType",
            timestamps: true,
            createdAt: false,
            updatedAt: true,
        }
    );

    RewardType.associate = (models) => {
        // RewardType.hasMany(models.Reward, {
        //     foreignKey: "typeId",
        //     as: 'rewards', // Optional alias for better readability
        // });
        RewardType.hasMany(models.RewardSubType, {
            foreignKey: "typeId",
            as: 'subTypes',
        });
        RewardType.belongsTo(models.User, {
            foreignKey: 'updatedBy',
            as: 'updatedByName'
        });
    };

    return RewardType;
};
