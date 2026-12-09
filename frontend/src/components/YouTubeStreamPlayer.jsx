import React, { useState } from 'react';
import { Card, Input, Button, Avatar, Tag, Space, Typography } from 'antd';
import { EyeOutlined, SendOutlined, FireOutlined, ShareAltOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Text, Title } = Typography;

export const YouTubeStreamPlayer = ({ stream }) => {
  const { user } = useAuth();
  const [chatMessages, setChatMessages] = useState(stream?.comments || []);
  const [inputMsg, setInputMsg] = useState('');
  const [viewers, setViewers] = useState(stream?.viewersCount || 1420);
  const [currentScore, setCurrentScore] = useState(
    stream?.currentScore || 'LHR 142/4 (16.2 ov) | RR: 8.7'
  );

  const handleSendChat = () => {
    if (!inputMsg.trim()) return;
    const newMsg = {
      id: Date.now(),
      user: user?.name || 'Pakistani Sports Fan',
      text: inputMsg.trim(),
      time: 'Just now'
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setInputMsg('');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px' }}>
      {/* Video & Score Overlay Side */}
      <div>
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingTop: '56.25%', // 16:9 Aspect Ratio
            background: '#1A1814',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* YouTube IFrame Embed */}
          <iframe
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 0
            }}
            src={`https://www.youtube.com/embed/${stream?.youtubeVideoId || 'dQw4w9WgXcQ'}?autoplay=0&rel=0&modestbranding=1`}
            title={stream?.title || 'Pakistan Sports Portal Broadcast'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Broadcast Live Badge */}
          <div
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              zIndex: 10,
              display: 'flex',
              gap: '8px'
            }}
          >
            <Tag color="#1F7A45" style={{ fontWeight: 700, padding: '4px 10px', fontSize: '12px' }}>
              🔴 LIVE
            </Tag>
            <Tag
              color="rgba(17, 17, 17, 0.85)"
              style={{
                color: '#FFFFFF',
                fontWeight: 600,
                padding: '4px 10px',
                backdropFilter: 'blur(4px)',
                border: 'none'
              }}
            >
              <EyeOutlined style={{ marginRight: 6 }} /> {viewers.toLocaleString()} watching
            </Tag>
          </div>

          {/* Modern Live Score Overlay Banner */}
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              right: '16px',
              background: 'linear-gradient(90deg, rgba(17,17,17,0.95) 0%, rgba(17,17,17,0.85) 100%)',
              borderLeft: '4px solid #1F7A45',
              borderRadius: '8px',
              padding: '10px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              zIndex: 10
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: '#FFFFFF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                MATCH TICKER • {stream?.sport || 'Cricket'}
              </div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>
                {currentScore}
              </div>
            </div>
            <Space>
              <Tag color="#FFFFFF" style={{ color: '#1A1814', fontWeight: 600 }}>LIVE STATS</Tag>
            </Space>
          </div>
        </div>

        {/* Broadcast Details */}
        <div style={{ marginTop: '16px' }}>
          <Title level={4} style={{ margin: '0 0 8px 0', color: '#1A1814' }}>
            {stream?.title}
          </Title>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              <Avatar style={{ backgroundColor: '#1F7A45' }}>KH</Avatar>
              <div>
                <Text strong>{stream?.channelName || 'Pakistan Sports Portal Live'}</Text>
                <div style={{ fontSize: '12px', color: '#1A1814' }}>Official Grassroots Broadcast</div>
              </div>
            </Space>
            <Button icon={<ShareAltOutlined />}>Share Stream</Button>
          </div>
        </div>
      </div>

      {/* Live Chat Panel */}
      <Card
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Live Chat</span>
            <Tag color="#1F7A45"><FireOutlined /> Match Discussion</Tag>
          </div>
        }
        style={{
          height: '520px',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
        }}
        bodyStyle={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '12px',
          overflow: 'hidden'
        }}
      >
        {/* Message Feed */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            paddingRight: '6px'
          }}
        >
          {chatMessages.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#1A1814', marginTop: '60px' }}>
              No messages yet. Join the conversation!
            </div>
          ) : (
            chatMessages.map((m) => (
              <div
                key={m.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '8px',
                  padding: '8px 10px',
                  borderLeft: '3px solid #1F7A45'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#1A1814' }}>
                  <Text strong style={{ color: '#1A1814' }}>{m.user}</Text>
                  <span>{m.time}</span>
                </div>
                <div style={{ fontSize: '13px', marginTop: '2px', color: '#1A1814' }}>{m.text}</div>
              </div>
            ))
          )}
        </div>

        {/* Chat Input */}
        <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
          <Input
            placeholder="Comment on live match..."
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            onPressEnter={handleSendChat}
            maxLength={180}
          />
          <Button type="primary" icon={<SendOutlined />} onClick={handleSendChat} />
        </div>
      </Card>
    </div>
  );
};

export default YouTubeStreamPlayer;
