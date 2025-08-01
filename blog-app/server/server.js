const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const notificationQueue = require('./services/notificationQueue');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/posts', require('./routes/posts'));
app.use('/api/notifications', require('./routes/notifications'));

// Start notification queue processor
notificationQueue.startProcessor();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
