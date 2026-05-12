const db = require("../models/index");

class EventService {
    async createEvent(data) {
        try {
            const event = await db.Event.create(data);
            return event;
        } catch (error) {
            throw error;
        }
    }

    async getAllEvents() {
        try {
            const events = await db.Event.findAll({
                include: [
                    {
                        model: db.Activity,
                        as: 'activityTitle',
                        attributes: ['title']
                    },
                    {
                        model: db.User,
                        as: 'updatedByName',
                        attributes: ['username']
                    }
                ],
            });
            return events;
        } catch (error) {
            throw error;
        }
    }

    async updateEvent(eventId, eventData) {
        const transaction = await db.sequelize.transaction();

        try {
            const event = await db.Event.findByPk(eventId, { transaction });
            if (!event) {
                throw new Error("Event not found");
            }
            await event.update(eventData, { transaction });

            await transaction.commit();
            return event;

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async deleteEvent(eventId) {
        const transaction = await db.sequelize.transaction();

        try {
            const event = await db.Event.findByPk(eventId, { transaction });
            if (!event) {
                throw new Error("Event not found");
            }
            await event.destroy({ transaction });

            await transaction.commit();
            return event;

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async getEventsByActivityId(activityId) {
        try {
            const events = await db.Event.findAll({
                where: { activityId },
                include: [
                    {
                        model: db.Activity,
                        as: 'activityTitle',
                        attributes: ['title']
                    },
                    {
                        model: db.User,
                        as: 'updatedByName',
                        attributes: ['username']
                    }
                ],
            });

            return events;

        } catch (error) {
            throw error;
        }
    }

}

module.exports = new EventService();
