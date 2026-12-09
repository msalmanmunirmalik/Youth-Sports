import React from 'react';
import { Drawer, List, Button, Tag, Typography, Empty, Space } from 'antd';
import {
  CheckOutlined,
  TrophyOutlined,
  CalendarOutlined,
  HeartOutlined,
  BellOutlined
} from '@ant-design/icons';
import { useNotifications } from '../context/NotificationContext';

const { Text, Title } = Typography;

export const NotificationDrawer = () => {
  const { notifications, unreadCount, isDrawerOpen, setIsDrawerOpen, markAllAsRead, markAsRead } =
    useNotifications();

  const getNotifIcon = (type) => {
    switch (type) {
      case 'match_invite':
        return <CalendarOutlined style={{ color: '#1A1814', fontSize: '18px' }} />;
      case 'tournament_alert':
        return <TrophyOutlined style={{ color: '#1A1814', fontSize: '18px' }} />;
      case 'social_like':
        return <HeartOutlined style={{ color: '#1A1814', fontSize: '18px' }} />;
      default:
        return <BellOutlined style={{ color: '#1A1814', fontSize: '18px' }} />;
    }
  };

  return (
    <Drawer
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space>
            <span>Sports Notifications</span>
            {unreadCount > 0 && <Tag color="#1F7A45">{unreadCount} New</Tag>}
          </Space>
          {unreadCount > 0 && (
            <Button type="link" size="small" onClick={markAllAsRead}>
              Mark all read
            </Button>
          )}
        </div>
      }
      placement="right"
      width={400}
      onClose={() => setIsDrawerOpen(false)}
      open={isDrawerOpen}
    >
      {notifications.length === 0 ? (
        <Empty description="No notifications yet" style={{ marginTop: '60px' }} />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={notifications}
          renderItem={(item) => (
            <List.Item
              onClick={() => markAsRead(item.id)}
              style={{
                background: item.isRead ? '#FFFFFF' : '#FFFFFF',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '8px',
                cursor: 'pointer',
                borderLeft: item.isRead ? '3px solid transparent' : '3px solid #1F7A45'
              }}
            >
              <List.Item.Meta
                avatar={<div style={{ marginTop: '4px' }}>{getNotifIcon(item.type)}</div>}
                title={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text strong style={{ fontSize: '14px', color: '#1A1814' }}>
                      {item.title}
                    </Text>
                    <span style={{ fontSize: '11px', color: '#1A1814' }}>{item.time}</span>
                  </div>
                }
                description={
                  <div style={{ fontSize: '13px', color: '#1A1814', marginTop: '4px' }}>
                    {item.body}
                  </div>
                }
              />
            </List.Item>
          )}
        />
      )}
    </Drawer>
  );
};

export default NotificationDrawer;
