import React from 'react';

const PostCard = ({ post, currentUser, onLike }) => {
  const hasLiked = post.likes?.some(like => like.userId === currentUser.id);
  const isOwnPost = post.authorId === currentUser.id;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author">
          <span className="author-name">👤 {post.authorName}</span>
          {isOwnPost && <span className="own-post-badge">Your Post</span>}
        </div>
        <span className="post-date">{formatDate(post.createdAt)}</span>
      </div>
      
      <h3 className="post-title">{post.title}</h3>
      <p className="post-content">{post.content}</p>
      
      <div className="post-actions">
        <button 
          className={`like-btn ${hasLiked ? 'liked' : ''}`}
          onClick={() => onLike(post._id)}
          disabled={isOwnPost || hasLiked}
        >
          {hasLiked ? '❤️' : '🤍'} {post.likeCount || 0}
        </button>
        
        {isOwnPost && (
          <span className="own-post-note">You can't like your own post</span>
        )}
        {hasLiked && !isOwnPost && (
          <span className="liked-note">You liked this post</span>
        )}
      </div>
    </div>
  );
};

export default PostCard;
