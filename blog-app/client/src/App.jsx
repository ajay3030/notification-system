import React, { useState } from 'react';
import PostList from './components/PostList';
import CreatePost from './components/CreatePost';
import Notifications from './components/Notifications';
import './App.css';

const USERS = [
  { id: '1', name: 'Alice Johnson' },
  { id: '2', name: 'Bob Smith' },
  { id: '3', name: 'Carol Davis' },
  { id: '4', name: 'David Wilson' }
];

function App() {
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostLiked = (postId, newLikeCount) => {
    setPosts(posts.map(post => 
      post._id === postId 
        ? { ...post, likeCount: newLikeCount }
        : post
    ));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📝 Blog POC</h1>
        <div className="user-selector">
          <label>Current User: </label>
          <select 
            value={currentUser.id} 
            onChange={(e) => setCurrentUser(USERS.find(u => u.id === e.target.value))}
          >
            {USERS.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>
      </header>

      <nav className="nav-tabs">
        <button 
          className={activeTab === 'posts' ? 'active' : ''}
          onClick={() => setActiveTab('posts')}
        >
          📝 Posts
        </button>
        <button 
          className={activeTab === 'create' ? 'active' : ''}
          onClick={() => setActiveTab('create')}
        >
          ✏️ Create Post
        </button>
        <button 
          className={activeTab === 'notifications' ? 'active' : ''}
          onClick={() => setActiveTab('notifications')}
        >
          🔔 Notifications
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'posts' && (
          <PostList 
            currentUser={currentUser}
            posts={posts}
            setPosts={setPosts}
            onPostLiked={handlePostLiked}
          />
        )}
        {activeTab === 'create' && (
          <CreatePost 
            currentUser={currentUser}
            onPostCreated={handlePostCreated}
          />
        )}
        {activeTab === 'notifications' && (
          <Notifications 
            currentUser={currentUser}
            notifications={notifications}
            setNotifications={setNotifications}
          />
        )}
      </main>
    </div>
  );
}

export default App;
