import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import PostCard from './PostCard';

const PostList = ({ currentUser, posts, setPosts, onPostLiked }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const fetchedPosts = await api.getPosts();
      setPosts(fetchedPosts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const result = await api.likePost(postId, {
        userId: currentUser.id,
        userName: currentUser.name
      });
      onPostLiked(postId, result.likeCount);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="loading">Loading posts...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h2>📰 Latest Posts</h2>
        <button onClick={loadPosts} className="refresh-btn">
          🔄 Refresh
        </button>
      </div>
      
      {posts.length === 0 ? (
        <div className="empty-state">
          <p>No posts yet. Be the first to create one!</p>
        </div>
      ) : (
        <div className="posts-container">
          {posts.map(post => (
            <PostCard 
              key={post._id}
              post={post}
              currentUser={currentUser}
              onLike={handleLike}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;
