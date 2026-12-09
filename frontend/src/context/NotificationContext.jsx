import React, { createContext, useContext, useState } from 'react';
import { MOCK_NOTIFICATIONS } from '../api/mockData';
import { notification } from 'antd';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [unreadCount, setUnreadCount] = useState(() =>
    MOCK_NOTIFICATIONS.filter((n) => !n.isRead).length
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const triggerPushAlert = (title, message) => {
    const newNotif = {
      id: Date.now(),
      type: 'match_invite',
      title,
      body: message,
      time: 'Just now',
      isRead: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
    setUnreadCount((prev) => prev + 1);

    // FCM-style toast
    notification.open({
      message: `🔔 ${title}`,
      description: message,
      placement: 'topRight',
      duration: 4.5
    });
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isDrawerOpen,
        setIsDrawerOpen,
        markAllAsRead,
        markAsRead,
        triggerPushAlert
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
