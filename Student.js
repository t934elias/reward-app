const crypto = require('crypto');

module.exports = (sequelize, DataTypes) => {

    const PendingReward = sequelize.define(
        "PendingReward",
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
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
            rewardId: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "Reward",
                    key: "id",
                },
            },
            pointsValue: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            date: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            expiresAt: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            confirmationCode: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
                defaultValue: function () {
                    //randomBytes(4) => 8 characters string
                    return crypto.randomBytes(4).toString('hex');
                },
            },
            updatedBy: {
                type: DataTypes.INTEGER,
                allowNull: true, //special case-->null if change is from the app
                references: {
                    model: 'User',
                    key: 'id',
                },
            },
        },
        {
            tableName: "pendingReward",
            timestamps: true,
            createdAt: false,
            updatedAt: true,
        }
    );

    PendingReward.associate = (models) => {
        PendingReward.belongsTo(models.Student, {
            foreignKey: "studentId"
        });
        PendingReward.belongsTo(models.Reward, {
            foreignKey: "rewardId", as: 'reward'
        });
        PendingReward.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'updatedByName' })
    };

    return PendingReward;
}

