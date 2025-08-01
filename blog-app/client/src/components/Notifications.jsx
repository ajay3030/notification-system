import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

const Notifications = ({ currentUser, notifications, setNotifications }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNotifications();
  }, [currentUser.id]);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const fetchedNotifications = await api.getNotifications(currentUser.id);
      setNotifications(fetchedNotifications);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await api.markNotificationRead(notificationId);
      setNotifications(notifications.map(notif => 
        notif._id === notificationId 
          ? { ...notif, read: true }
          : notif
      ));
    } catch (err) {
      alert('Error marking notification as read: ' + err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) return <div className="loading">Loading notifications...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notifications">
      <div className="notifications-header">
        <h2>🔔 Notifications</h2>
        <div className="notification-stats">
          <span className="unread-count">{unreadCount} unread</span>
          <button onClick={loadNotifications} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>
      </div>
      
      {notifications.length === 0 ? (
        <div className="empty-state">
          <p>No notifications yet. Create some posts to get likes!</p>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map(notification => (
            <div 
              key={notification._id}
              className={`notification-card ${!notification.read ? 'unread' : 'read'}`}
            >
              <div className="notification-content">
                <div className="notification-type">
                  {notification.type === 'like' && '❤️'}
                </div>
                <div className="notification-details">
                  <p className="notification-message">{notification.message}</p>
                  <div className="notification-meta">
                    <span className="notification-date">
                      {formatDate(notification.createdAt)}
                    </span>
                    {notification.triggeredBy && (
                      <span className="triggered-by">
                        by {notification.triggeredBy.userName}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {!notification.read && (
                <button 
                  onClick={() => markAsRead(notification._id)}
                  className="mark-read-btn"
                  title="Mark as read"
                >
                  ✓
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
