const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const notificationQueue = require('../services/notificationQueue');

// Get notifications for a user
router.get('/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const notifications = await Notification.find({ userId })
            .populate('postId', 'title')
            .sort({ createdAt: -1 })
            .limit(50);
        
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mark notification as read
router.patch('/:id/read', async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            { read: true },
            { new: true }
        );
        
        if (!notification) {
            return res.status(404).json({ error: 'Notification not found' });
        }
        
        res.json(notification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get queue status (for debugging)
router.get('/queue/status', (req, res) => {
    res.json(notificationQueue.getStatus());
});

module.exports = router;
