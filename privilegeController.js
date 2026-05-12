const EventsService = require("../services/eventService");

exports.createEvent = async (req, res) => {
  try {
    const event = await EventsService.createEvent(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllEvents = async (req, res) => {
  try {
    const events = await EventsService.getAllEvents();
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// exports.getPrivilegeById = async (req, res) => {
//   try {
//     const privilege = await EventsService.getPrivilegeById(req.params.id);
//     res.status(200).json(privilege);
//   } catch (error) {
//     res.status(404).json({ message: error.message });
//   }
// };

exports.updateEvent = async (req, res) => {
  try {
    const event = await EventsService.updateEvent(
      req.params.id,
      req.body
    );
    res.status(200).json(event);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    await EventsService.deleteEvent(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.getEventsByActivityId = async (req, res) => {
  try {
    const events = await EventsService.getEventsByActivityId(
      req.params.id
    );
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
