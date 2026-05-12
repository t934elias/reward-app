const express = require("express");
const router = express.Router();
const eventsController = require("../controllers/eventController");

router.get("/events", eventsController.getAllEvents);
router.post("/events", eventsController.createEvent);
// router.get("/events/id/:id", eventsController.getPrivilegeById);
router.put("/events/:id", eventsController.updateEvent);
router.delete("/events/:id", eventsController.deleteEvent);
router.get(
    "/events/activityId/:id",
    eventsController.getEventsByActivityId
);
module.exports = router;
