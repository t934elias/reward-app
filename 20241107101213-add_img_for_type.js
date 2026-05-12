const express = require("express");
const cors = require("cors");
const path = require('path');

require("dotenv").config();
const app = express();
const port = process.env.PORT;
const n = process.env.DB_NAME;
const u = process.env.DB_USER;
const p = process.env.DB_PASSWORD;

app.use(cors());
const bodyParser = require("body-parser");

const userRoutes = require("./routes/userRoutes");
const studentRoutes = require("./routes/studentRoutes");
const levelRoutes = require("./routes/levelRoutes");
//const authRoutes = require('./routes/authRoutes');
const activityRoutes = require("./routes/activityRoutes");
const pendingRewards = require("./routes/pendingRewardRoutes");
const rewardPointsHistory = require("./routes/rewardPointsHistoryRoutes");
const activityPointsHistory = require("./routes/activitiesHistoryRoutes");
const privilegeRoutes = require("./routes/privilegeRoutes");
const eventRoutes = require("./routes/eventRoutes");
const rewardRoutes = require("./routes/rewardRoutes");
const rewardTypeRoutes = require("./routes/rewardTypeRoutes");
const rewardSubTypeRoutes = require("./routes/rewardSubTypeRoutes");

// Import models to initialize them and their associations
const db = require("./models/index"); // Correct usage

// Create an anonymous function to establish the database connection.
const initApp = async () => {
  // Test the connection.
  try {
    await db.sequelize.authenticate(); // Correct the call to use the sequelize instance
    console.log("Connection has been established successfully.");

    app.use(bodyParser.json());

    // Define your API routes
    app.use("/api", userRoutes);
    app.use("/api", studentRoutes);
    app.use("/api", levelRoutes);
    // app.use('/api', authRoutes);
    app.use("/api", activityRoutes);
    app.use("/api", rewardPointsHistory);
    app.use("/api", activityPointsHistory);
    app.use("/api", pendingRewards);
    app.use("/api", privilegeRoutes);
    app.use("/api", rewardRoutes);
    app.use("/api", rewardTypeRoutes);
    app.use("/api", rewardSubTypeRoutes);
    app.use("/api", eventRoutes);
    app.use('/FileServer/SponsorsLogos', express.static(path.join(__dirname, 'FileServer', 'SponsorsLogos')));
    app.use('/FileServer/RewardTypesImages', express.static(path.join(__dirname, 'FileServer', 'RewardTypesImages')));

    app.listen(port, () => {
      console.log(`Server is running at: http://localhost:${port}`);
    });
  } catch (error) {
    console.error(`Cannot connect to the database: ${u} ${p} ${n}`, error);
  }
};

/**
 * Initialize the application.
 */
initApp();
