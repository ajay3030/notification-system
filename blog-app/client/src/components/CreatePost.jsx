import React, { useState } from 'react';
import { api } from '../services/api';

const CreatePost = ({ currentUser, onPostCreated }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    try {
      setIsSubmitting(true);
      const newPost = await api.createPost({
        title: title.trim(),
        content: content.trim(),
        authorId: currentUser.id,
        authorName: currentUser.name
      });
      
      onPostCreated(newPost);
      setTitle('');
      setContent('');
      alert('Post created successfully!');
    } catch (err) {
      alert('Error creating post: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-post">
      <h2>✏️ Create New Post</h2>
      <form onSubmit={handleSubmit} className="create-post-form">
        <div className="form-group">
          <label htmlFor="title">Post Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your post title..."
            maxLength={100}
          />
          <small>{title.length}/100 characters</small>
        </div>
        
        <div className="form-group">
          <label htmlFor="content">Post Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows={6}
            maxLength={1000}
          />
          <small>{content.length}/1000 characters</small>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            disabled={isSubmitting || !title.trim() || !content.trim()}
            className="submit-btn"
          >
            {isSubmitting ? '📝 Publishing...' : '📝 Publish Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
