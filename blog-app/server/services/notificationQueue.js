const Notification = require('../models/Notification');
const Post = require('../models/Post');

class NotificationQueue {
    constructor() {
        this.queue = [];
        this.processing = false;
        this.processingInterval = null;
    }

    // Add job to queue
    addJob(job) {
        this.queue.push({
            ...job,
            timestamp: new Date(),
            id: Math.random().toString(36).substr(2, 9)
        });
        console.log(`Job added to queue. Queue size: ${this.queue.length}`);
    }

    // Process queue every second
    startProcessor() {
        if (this.processingInterval) {
            clearInterval(this.processingInterval);
        }

        this.processingInterval = setInterval(async () => {
            await this.processQueue();
        }, 1000);

        console.log('Notification queue processor started');
    }

    // Process all jobs in queue
    async processQueue() {
        if (this.processing || this.queue.length === 0) {
            return;
        }

        this.processing = true;
        const jobsToProcess = [...this.queue];
        this.queue = [];

        console.log(`Processing ${jobsToProcess.length} jobs from queue`);

        for (const job of jobsToProcess) {
            try {
                await this.processJob(job);
            } catch (error) {
                console.error('Error processing job:', error);
                // Optionally re-queue failed jobs
            }
        }

        this.processing = false;
    }

    // Process individual job
    async processJob(job) {
        try {
            switch (job.type) {
                case 'like':
                    await this.processLikeNotification(job);
                    break;
                default:
                    console.log('Unknown job type:', job.type);
            }
        } catch (error) {
            console.error('Error processing job:', error);
            throw error;
        }
    }

    // Process like notification
    async processLikeNotification(job) {
        const { postId, likedBy, postAuthorId } = job.data;

        // Don't notify if user likes their own post
        if (likedBy.userId === postAuthorId) {
            return;
        }

        // Get post details
        const post = await Post.findById(postId);
        if (!post) {
            console.error('Post not found:', postId);
            return;
        }

        // Create notification
        const notification = new Notification({
            userId: postAuthorId,
            type: 'like',
            message: `${likedBy.userName} liked your post "${post.title}"`,
            postId: postId,
            triggeredBy: {
                userId: likedBy.userId,
                userName: likedBy.userName
            }
        });

        await notification.save();
        console.log(`Notification created for user ${postAuthorId}`);
    }

    // Get queue status
    getStatus() {
        return {
            queueSize: this.queue.length,
            processing: this.processing
        };
    }

    // Stop processor
    stopProcessor() {
        if (this.processingInterval) {
            clearInterval(this.processingInterval);
            this.processingInterval = null;
        }
        console.log('Notification queue processor stopped');
    }
}

module.exports = new NotificationQueue();
