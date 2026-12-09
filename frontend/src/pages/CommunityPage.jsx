import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Input,
  Button,
  Avatar,
  Select,
  Tag,
  Typography,
  Space,
  message,
  Divider
} from 'antd';
import {
  SendOutlined,
  PictureOutlined,
  FireOutlined,
  TrophyOutlined,
  EnvironmentOutlined,
  SmileOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_POSTS, MOCK_SPORTS, MOCK_CITIES } from '../api/mockData';
import { PostCard } from '../components/PostCard';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export const CommunityPage = () => {
  const { user } = useAuth();
  const { triggerPushAlert } = useNotifications();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [postContent, setPostContent] = useState('');
  const [postSport, setPostSport] = useState('Cricket');
  const [postImage, setPostImage] = useState('');
  const [selectedSport, setSelectedSport] = useState('All Sports');
  const [selectedCity, setSelectedCity] = useState('All Cities');

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await apiClient.request('/posts');
      if (res.success) {
        setPosts(res.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async () => {
    if (!postContent.trim()) {
      message.warning('Please write something before publishing!');
      return;
    }

    try {
      const payload = {
        content: postContent,
        sport: postSport,
        image: postImage.trim() || null
      };

      const res = await apiClient.request('/posts', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (res.success) {
        message.success('Sports update published to community feed!');
        triggerPushAlert('Post Published', 'Your update is now live on the sports feed.');
        setPostContent('');
        setPostImage('');
        fetchPosts();
      }
    } catch (e) {
      message.error(e.message || 'Failed to post update');
    }
  };

  const filteredPosts = posts.filter((p) => {
    const matchesSport = selectedSport === 'All Sports' || p.sport === selectedSport;
    const matchesCity = selectedCity === 'All Cities' || p.authorCity === selectedCity;
    return matchesSport && matchesCity;
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <Row gutter={[32, 24]}>
        {/* Main Feed Column */}
        <Col xs={24} lg={16}>
          {/* Create Post Card */}
          <Card
            style={{
              borderRadius: '16px',
              border: '1px solid #E2D9C8',
              marginBottom: '24px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}
            bodyStyle={{ padding: '20px' }}
          >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <Avatar size={44} src={user?.avatar} style={{ backgroundColor: '#1F7A45' }}>
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
              <div style={{ flex: 1 }}>
                <TextArea
                  rows={3}
                  placeholder={`Share match results, recruitment calls, or sports highlights, ${user?.name?.split(' ')[0] || 'Athlete'}...`}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  style={{ borderRadius: '10px', resize: 'none' }}
                />

                {postImage && (
                  <div style={{ marginTop: '10px', position: 'relative' }}>
                    <img src={postImage} alt="Preview" style={{ maxHeight: '160px', borderRadius: '8px' }} />
                    <Button size="small" danger onClick={() => setPostImage('')} style={{ marginLeft: '10px' }}>
                      Remove
                    </Button>
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '14px',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}
                >
                  <Space wrap>
                    <Select value={postSport} onChange={setPostSport} style={{ width: 150 }}>
                      {MOCK_SPORTS.map((s) => (
                        <Option key={s.id} value={s.name}>{s.name}</Option>
                      ))}
                    </Select>
                    <Button
                      icon={<PictureOutlined />}
                      onClick={() => {
                        const url = prompt('Enter Image URL for sports highlight:');
                        if (url) setPostImage(url);
                      }}
                    >
                      Add Photo
                    </Button>
                  </Space>

                  <Button
                    type="primary"
                    icon={<SendOutlined />}
                    onClick={handleCreatePost}
                    style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45', fontWeight: 600 }}
                  >
                    Publish Post
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Filter Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <Title level={4} style={{ margin: 0, color: '#1A1814' }}>
              Sports Feed ({filteredPosts.length})
            </Title>
            <Space>
              <Select value={selectedSport} onChange={setSelectedSport} style={{ width: 140 }}>
                <Option value="All Sports">All Sports</Option>
                {MOCK_SPORTS.map((s) => (
                  <Option key={s.id} value={s.name}>{s.name}</Option>
                ))}
              </Select>
              <Select value={selectedCity} onChange={setSelectedCity} style={{ width: 130 }}>
                {MOCK_CITIES.map((c) => (
                  <Option key={c} value={c}>{c}</Option>
                ))}
              </Select>
            </Space>
          </div>

          {/* Feed List */}
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </Col>

        {/* Right Sidebar: Trending Topics & Popular Athletes */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FireOutlined style={{ color: '#1A1814' }} />
                <span>Trending in Pakistan Sports</span>
              </div>
            }
            style={{ borderRadius: '16px', border: '1px solid #E2D9C8', marginBottom: '24px' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { tag: '#LahoreTapeballChampionship', posts: '2.4k posts', sport: 'Cricket' },
                { tag: '#KarachiFutsalDerby', posts: '1.8k posts', sport: 'Football' },
                { tag: '#IslamabadBadmintonOpen', posts: '950 posts', sport: 'Badminton' },
                { tag: '#RawalpindiSpeedstersHunt', posts: '720 posts', sport: 'Cricket' },
                { tag: '#SialkotMasterWillow', posts: '540 posts', sport: 'Marketplace' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong style={{ color: '#1A1814', display: 'block' }}>{item.tag}</Text>
                    <span style={{ fontSize: '12px', color: '#1A1814' }}>{item.posts}</span>
                  </div>
                  <Tag color="#1F7A45">{item.sport}</Tag>
                </div>
              ))}
            </div>
          </Card>

          <Card
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrophyOutlined style={{ color: '#1A1814' }} />
                <span>Top MVP Athletes This Week</span>
              </div>
            }
            style={{ borderRadius: '16px', border: '1px solid #E2D9C8' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Hamza Tariq', city: 'Lahore', sport: 'Cricket', stat: '142 runs & 4 wkts' },
                { name: 'Babar Ali Khan', city: 'Karachi', sport: 'Cricket', stat: '218 runs (2 POTM)' },
                { name: 'Zainab Fatima', city: 'Islamabad', sport: 'Badminton', stat: '3 Gold Medals' },
                { name: 'Shaheen Malik', city: 'Rawalpindi', sport: 'Cricket', stat: '14 wkts (138 kph)' }
              ].map((athlete, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong style={{ color: '#1A1814' }}>{athlete.name}</Text>
                    <div style={{ fontSize: '12px', color: '#1A1814' }}>{athlete.city} • {athlete.stat}</div>
                  </div>
                  <Tag color="gold">#{idx + 1}</Tag>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CommunityPage;
