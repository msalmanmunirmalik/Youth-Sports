import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Typography,
  Tag,
  Button,
  Tabs,
  Space,
  Avatar,
  Modal,
  Form,
  Input,
  Select,
  message
} from 'antd';
import {
  PlayCircleOutlined,
  PlusOutlined,
  VideoCameraOutlined,
  TrophyOutlined,
  EyeOutlined,
  FireOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_STREAMS } from '../api/mockData';
import { YouTubeStreamPlayer } from '../components/YouTubeStreamPlayer';
import { useAuth } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

export const WatchPage = () => {
  const { user } = useAuth();
  const [streams, setStreams] = useState(MOCK_STREAMS);
  const [activeStream, setActiveStream] = useState(MOCK_STREAMS[0]);
  const [attachModalOpen, setAttachModalOpen] = useState(false);
  const [form] = Form.useForm();

  const handleAttachSubmit = (values) => {
    // Extract video ID from youtube URL or plain ID
    let vidId = values.youtubeUrl.trim();
    if (vidId.includes('v=')) {
      vidId = vidId.split('v=')[1].split('&')[0];
    } else if (vidId.includes('youtu.be/')) {
      vidId = vidId.split('youtu.be/')[1].split('?')[0];
    }

    const newStream = {
      id: streams.length + 1,
      uuid: 'stream-' + Date.now(),
      title: values.title,
      sport: values.sport,
      youtubeVideoId: vidId || 'dQw4w9WgXcQ',
      status: 'live',
      scheduledStart: 'Now',
      viewersCount: 1,
      currentScore: values.initialScore || 'Match in progress',
      channelName: user?.name ? `${user.name} Stream` : 'Portal Community Live',
      thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=450&fit=crop',
      comments: []
    };

    setStreams([newStream, ...streams]);
    setActiveStream(newStream);
    setAttachModalOpen(false);
    form.resetFields();
    message.success('YouTube Live stream attached to match!');
  };

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            🔴 KHELHUB WATCH THEATER
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Live Sports & Grassroots Streaming
          </Title>
          <Text type="secondary">
            Watch live amateur and semi-pro matches across Pakistan with interactive score ticker and community chat.
          </Text>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setAttachModalOpen(true)}
          style={{ fontWeight: 600, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
        >
          Attach Live Stream
        </Button>
      </div>

      {/* Main Broadcast Theater Player */}
      <div style={{ marginBottom: '48px' }}>
        <YouTubeStreamPlayer stream={activeStream} />
      </div>

      {/* Broadcast Catalog */}
      <div style={{ marginTop: '40px' }}>
        <Title level={3} style={{ color: '#1A1814', marginBottom: '20px' }}>
          Explore Broadcasts & Channels
        </Title>

        <Tabs
          defaultActiveKey="live"
          items={[
            {
              key: 'live',
              label: '🔴 Live Now',
              children: (
                <Row gutter={[20, 20]}>
                  {streams.filter((s) => s.status === 'live').map((s) => (
                    <Col xs={24} sm={12} md={8} key={s.id}>
                      <Card
                        hoverable
                        onClick={() => {
                          setActiveStream(s);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        style={{
                          borderRadius: '14px',
                          overflow: 'hidden',
                          border: activeStream.id === s.id ? '2px solid #1F7A45' : '1px solid #E2D9C8'
                        }}
                        bodyStyle={{ padding: '16px' }}
                      >
                        <div style={{ position: 'relative', height: '160px', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                          <img src={s.thumbnail} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                            <Tag color="#1F7A45" style={{ fontWeight: 700 }}>LIVE</Tag>
                          </div>
                          <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'rgba(0,0,0,0.8)', color: '#fff', fontSize: '11px', padding: '2px 8px', borderRadius: '4px' }}>
                            <EyeOutlined /> {s.viewersCount}
                          </div>
                        </div>
                        <Title level={5} ellipsis style={{ margin: '0 0 6px 0', color: '#1A1814' }}>
                          {s.title}
                        </Title>
                        <div style={{ fontSize: '13px', color: '#1A1814', fontWeight: 600 }}>
                          {s.currentScore}
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
              )
            },
            {
              key: 'upcoming',
              label: 'Upcoming Broadcasts',
              children: (
                <Row gutter={[20, 20]}>
                  {streams.filter((s) => s.status === 'upcoming').map((s) => (
                    <Col xs={24} sm={12} md={8} key={s.id}>
                      <Card hoverable style={{ borderRadius: '14px', overflow: 'hidden' }} bodyStyle={{ padding: '16px' }}>
                        <div style={{ position: 'relative', height: '160px', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                          <img src={s.thumbnail} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                            <Tag color="orange" style={{ fontWeight: 700 }}>UPCOMING</Tag>
                          </div>
                        </div>
                        <Title level={5} ellipsis style={{ margin: '0 0 6px 0', color: '#1A1814' }}>
                          {s.title}
                        </Title>
                        <div style={{ fontSize: '13px', color: '#1A1814' }}>
                          Starts: {s.scheduledStart}
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
              )
            },
            {
              key: 'highlights',
              label: 'Match Highlights & Replays',
              children: (
                <Row gutter={[20, 20]}>
                  {streams.filter((s) => s.status === 'ended').map((s) => (
                    <Col xs={24} sm={12} md={8} key={s.id}>
                      <Card
                        hoverable
                        onClick={() => {
                          setActiveStream(s);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        style={{ borderRadius: '14px', overflow: 'hidden' }}
                        bodyStyle={{ padding: '16px' }}
                      >
                        <div style={{ position: 'relative', height: '160px', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                          <img src={s.thumbnail} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                            <Tag color="purple" style={{ fontWeight: 700 }}>HIGHLIGHT</Tag>
                          </div>
                        </div>
                        <Title level={5} ellipsis style={{ margin: '0 0 6px 0', color: '#1A1814' }}>
                          {s.title}
                        </Title>
                        <div style={{ fontSize: '13px', color: '#1A1814' }}>
                          {s.currentScore}
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
              )
            }
          ]}
        />
      </div>

      {/* ========================================================================
          MODAL: ATTACH LIVESTREAM
          ======================================================================== */}
      <Modal
        title="Attach YouTube Live Stream to Match"
        open={attachModalOpen}
        onCancel={() => setAttachModalOpen(false)}
        footer={null}
        width={520}
        centered
      >
        <Form form={form} layout="vertical" onFinish={handleAttachSubmit}>
          <Form.Item label="Broadcast Title" name="title" rules={[{ required: true }]}>
            <Input placeholder="e.g. Lahore Badshahs vs Karachi Stars Semi Final" />
          </Form.Item>
          <Form.Item label="YouTube Video ID or Live URL" name="youtubeUrl" rules={[{ required: true }]}>
            <Input placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ" />
          </Form.Item>
          <Form.Item label="Sport" name="sport" initialValue="Cricket">
            <Select>
              <Option value="Cricket">Cricket</Option>
              <Option value="Football / Futsal">Football / Futsal</Option>
              <Option value="Badminton">Badminton</Option>
              <Option value="Tennis / Padel">Tennis / Padel</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Initial Score Ticker Text" name="initialScore">
            <Input placeholder="e.g. LHR 142/4 (16.2 ov) | Target: 175" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block size="large" style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}>
            Go Live
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default WatchPage;
