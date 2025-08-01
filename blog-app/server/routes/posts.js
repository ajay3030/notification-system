const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const notificationQueue = require('../services/notificationQueue');

// Get all posts
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new post
router.post('/', async (req, res) => {
    try {
        const { title, content, authorId, authorName } = req.body;

        const post = new Post({
            title,
            content,
            authorId,
            authorName
        });

        await post.save();
        res.status(201).json(post);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Like a post
router.post('/:id/like', async (req, res) => {
    try {
        const { userId, userName } = req.body;
        const postId = req.params.id;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: 'Post not found' });
        }

        // Check if user already liked the post
        const existingLike = post.likes.find(like => like.userId === userId);
        if (existingLike) {
            return res.status(400).json({ error: 'Post already liked' });
        }

        // Add like to post
        post.likes.push({ userId, timestamp: new Date() });
        post.likeCount = post.likes.length;
        await post.save();

        // Add notification job to queue (non-blocking)
        notificationQueue.addJob({
            type: 'like',
            data: {
                postId: postId,
                likedBy: { userId, userName },
                postAuthorId: post.authorId
            }
        });

        res.json({ 
            message: 'Post liked successfully',
            likeCount: post.likeCount
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single post
router.get('/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json(post);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
