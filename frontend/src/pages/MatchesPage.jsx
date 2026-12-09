import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Input,
  Select,
  Button,
  Tag,
  Modal,
  Form,
  DatePicker,
  InputNumber,
  Radio,
  Space,
  Typography,
  Divider,
  Avatar,
  message,
  Tabs
} from 'antd';
import {
  SearchOutlined,
  PlusOutlined,
  FilterOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  TeamOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  GlobalOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_CITIES, MOCK_SPORTS } from '../api/mockData';
import { MatchCard } from '../components/MatchCard';
import { OpenStreetMap } from '../components/OpenStreetMap';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export const MatchesPage = ({ initialOpenOrganize = false }) => {
  const { user, isAuthenticated } = useAuth();
  const { triggerPushAlert } = useNotifications();

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedSport, setSelectedSport] = useState('All Sports');
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'map'

  // Modals state
  const [organizeModalOpen, setOrganizeModalOpen] = useState(initialOpenOrganize);
  const [detailsModalMatch, setDetailsModalMatch] = useState(null);
  const [resultModalMatch, setResultModalMatch] = useState(null);

  const [form] = Form.useForm();
  const [resultForm] = Form.useForm();

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const res = await apiClient.request('/matches');
      if (res.success) {
        setMatches(res.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleOrganizeSubmit = async (values) => {
    try {
      const payload = {
        title: values.title,
        sport: values.sport,
        matchFormat: values.matchFormat,
        city: values.city,
        venue: values.venue,
        startTime: values.startTime ? values.startTime.format('YYYY-MM-DD HH:mm:ss') : '2026-10-28 19:30:00',
        requiredPlayers: values.requiredPlayers,
        skillLevel: values.skillLevel,
        feePerPlayer: values.feePerPlayer || 0,
        rulesNotes: values.rulesNotes
      };

      const res = await apiClient.request('/matches', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (res.success) {
        message.success('Match created and published on Pakistan Sports Portal!');
        triggerPushAlert('Match Created', `Your match "${values.title}" has been published.`);
        form.resetFields();
        setOrganizeModalOpen(false);
        fetchMatches();
      }
    } catch (err) {
      message.error(err.message || 'Failed to create match');
    }
  };

  const handleJoinMatch = async (match) => {
    try {
      const res = await apiClient.request(`/matches/${match.id}/join`, {
        method: 'POST'
      });
      if (res.success) {
        message.success(`You have successfully joined "${match.title}"!`);
        triggerPushAlert('Match Confirmed', `Your slot for ${match.title} at ${match.venue} is confirmed.`);
        fetchMatches();
        if (detailsModalMatch && detailsModalMatch.id === match.id) {
          setDetailsModalMatch(res.data);
        }
      }
    } catch (err) {
      message.error(err.message || 'Unable to join match');
    }
  };

  const handlePublishResult = async (values) => {
    try {
      const res = await apiClient.request(`/matches/${resultModalMatch.id}/results`, {
        method: 'POST',
        body: JSON.stringify(values)
      });
      if (res.success) {
        message.success('Match score & result published!');
        setResultModalMatch(null);
        resultForm.resetFields();
        fetchMatches();
      }
    } catch (err) {
      message.error(err.message || 'Failed to record result');
    }
  };

  // Filter matches
  const filteredMatches = matches.filter((m) => {
    const matchesCity = selectedCity === 'All Cities' || m.city === selectedCity;
    const matchesSport = selectedSport === 'All Sports' || m.sport === selectedSport;
    const matchesSkill = selectedSkill === 'all' || m.skillLevel === selectedSkill;
    const matchesQuery =
      !searchQuery ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSport && matchesSkill && matchesQuery;
  });

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header & CTA */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '32px'
        }}
      >
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            PAKISTAN SPORTS COMMUNITY
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Match Discovery & Organization
          </Title>
          <Text type="secondary">
            Find open slots in Lahore, Karachi, Islamabad & beyond, or organize your own game.
          </Text>
        </div>

        <Space>
          <Radio.Group
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            buttonStyle="solid"
          >
            <Radio.Button value="cards">Cards View</Radio.Button>
            <Radio.Button value="map">🗺️ OpenStreetMap View</Radio.Button>
          </Radio.Group>
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={() => setOrganizeModalOpen(true)}
            style={{ fontWeight: 600, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
          >
            Organize a Match
          </Button>
        </Space>
      </div>

      {/* Filter Bar */}
      <Card
        style={{
          borderRadius: '16px',
          marginBottom: '32px',
          border: '1px solid #E2D9C8',
          boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
        }}
        bodyStyle={{ padding: '20px' }}
      >
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={8}>
            <Input
              prefix={<SearchOutlined style={{ color: '#1A1814' }} />}
              placeholder="Search by match title, ground, or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} sm={8} md={5}>
            <Select
              style={{ width: '100%' }}
              value={selectedCity}
              onChange={setSelectedCity}
            >
              {MOCK_CITIES.map((c) => (
                <Option key={c} value={c}>{c}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} sm={8} md={5}>
            <Select
              style={{ width: '100%' }}
              value={selectedSport}
              onChange={setSelectedSport}
            >
              <Option value="All Sports">All Sports</Option>
              {MOCK_SPORTS.map((s) => (
                <Option key={s.id} value={s.name}>{s.name}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} sm={8} md={4}>
            <Select
              style={{ width: '100%' }}
              value={selectedSkill}
              onChange={setSelectedSkill}
            >
              <Option value="all">All Skill Levels</Option>
              <Option value="beginner">Beginner</Option>
              <Option value="intermediate">Intermediate</Option>
              <Option value="advanced">Advanced</Option>
              <Option value="semi-pro">Semi-Pro</Option>
            </Select>
          </Col>
          <Col xs={12} sm={24} md={2}>
            <Button
              block
              onClick={() => {
                setSearchQuery('');
                setSelectedCity('All Cities');
                setSelectedSport('All Sports');
                setSelectedSkill('all');
              }}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Main Content: Cards or OpenStreetMap */}
      {viewMode === 'map' ? (
        <Card style={{ borderRadius: '16px', overflow: 'hidden', marginBottom: '40px' }} bodyStyle={{ padding: '8px' }}>
          <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, color: '#1A1814' }}>
              📍 OpenStreetMap View - {filteredMatches.length} Match Venues Pinpointed
            </span>
            <Tag color="#1F7A45">Real-time Coordinates</Tag>
          </div>
          <OpenStreetMap
            height="550px"
            markers={filteredMatches.map((m) => ({
              ...m,
              fee: m.feePerPlayer
            }))}
            onMarkerClick={(m) => setDetailsModalMatch(m)}
          />
        </Card>
      ) : (
        <Row gutter={[24, 24]}>
          {filteredMatches.length === 0 ? (
            <Col span={24}>
              <Card style={{ textAlign: 'center', padding: '60px 20px', borderRadius: '16px' }}>
                <TrophyOutlined style={{ fontSize: '48px', color: '#1A1814', marginBottom: '16px' }} />
                <Title level={4}>No matches found matching your filters</Title>
                <Text type="secondary">Try broadening your city or sport selection, or organize a new match!</Text>
                <div style={{ marginTop: '20px' }}>
                  <Button type="primary" onClick={() => setOrganizeModalOpen(true)}>
                    Organize a Match Now
                  </Button>
                </div>
              </Card>
            </Col>
          ) : (
            filteredMatches.map((m) => (
              <Col xs={24} md={12} lg={8} key={m.id}>
                <MatchCard
                  match={m}
                  onViewDetails={(match) => setDetailsModalMatch(match)}
                  onJoin={handleJoinMatch}
                  isUserJoined={m.participants?.some((p) => p.name === user?.name)}
                />
              </Col>
            ))
          )}
        </Row>
      )}

      {/* ========================================================================
          MODAL 1: ORGANIZE A MATCH WIZARD
          ======================================================================== */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>Organize a Match</span>
          </div>
        }
        open={organizeModalOpen}
        onCancel={() => setOrganizeModalOpen(false)}
        footer={null}
        width={620}
        centered
        style={{ borderRadius: '16px' }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleOrganizeSubmit}
          initialValues={{
            sport: 'Cricket',
            matchFormat: 'T20 Tapeball',
            city: user?.city || 'Lahore',
            skillLevel: 'intermediate',
            requiredPlayers: 16,
            feePerPlayer: 500,
            visibility: 'public'
          }}
        >
          <Form.Item
            label="Match Title"
            name="title"
            rules={[{ required: true, message: 'Please provide an enticing match title' }]}
          >
            <Input placeholder="e.g. Model Town Friday Floodlight T20 Clash" />
          </Form.Item>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Sport" name="sport" rules={[{ required: true }]}>
                <Select>
                  {MOCK_SPORTS.map((s) => (
                    <Option key={s.id} value={s.name}>{s.name}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Match Format" name="matchFormat" rules={[{ required: true }]}>
                <Input placeholder="e.g. T20, 5v5 Futsal, Doubles" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="City in Pakistan" name="city" rules={[{ required: true }]}>
                <Select>
                  {MOCK_CITIES.filter((c) => c !== 'All Cities').map((city) => (
                    <Option key={city} value={city}>{city}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Venue / Ground Name" name="venue" rules={[{ required: true }]}>
                <Input placeholder="e.g. Model Town Ground C-Block" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Match Date & Start Time" name="startTime">
                <DatePicker showTime style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Required Players" name="requiredPlayers" rules={[{ required: true }]}>
                <InputNumber min={2} max={30} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Fee per Player (PKR)" name="feePerPlayer">
                <InputNumber min={0} step={50} style={{ width: '100%' }} placeholder="0 for Free" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Skill Level" name="skillLevel">
                <Select>
                  <Option value="all">All Levels</Option>
                  <Option value="beginner">Beginner</Option>
                  <Option value="intermediate">Intermediate</Option>
                  <Option value="advanced">Advanced</Option>
                  <Option value="semi-pro">Semi-Pro</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Rules & Equipment Notes" name="rulesNotes">
            <TextArea rows={3} placeholder="e.g. White tape ball, floodlights active. Bibs provided. Arrive 15 mins early." />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            style={{ height: '46px', fontSize: '16px', fontWeight: 700, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
          >
            Publish Match to Community
          </Button>
        </Form>
      </Modal>

      {/* ========================================================================
          MODAL 2: DETAILED MATCH VIEW & ROSTER
          ======================================================================== */}
      {detailsModalMatch && (
        <Modal
          title={
            <div>
              <Tag color="#1F7A45">{detailsModalMatch.sport}</Tag>
              <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>
                {detailsModalMatch.title}
              </span>
            </div>
          }
          open={!!detailsModalMatch}
          onCancel={() => setDetailsModalMatch(null)}
          footer={[
            detailsModalMatch.status === 'upcoming' && (
              <Button
                key="join"
                type="primary"
                onClick={() => handleJoinMatch(detailsModalMatch)}
              >
                Join Match
              </Button>
            ),
            detailsModalMatch.status !== 'completed' && (
              <Button
                key="record"
                onClick={() => {
                  setResultModalMatch(detailsModalMatch);
                  setDetailsModalMatch(null);
                }}
              >
                Publish Results
              </Button>
            ),
            <Button key="close" onClick={() => setDetailsModalMatch(null)}>
              Close
            </Button>
          ]}
          width={680}
          centered
          style={{ borderRadius: '16px' }}
        >
          <Tabs
            defaultActiveKey="overview"
            items={[
              {
                key: 'overview',
                label: 'Overview & Venue',
                children: (
                  <div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>VENUE & CITY</Text>
                        <div style={{ fontWeight: 600 }}>{detailsModalMatch.venue}, {detailsModalMatch.city}</div>
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>SCHEDULE</Text>
                        <div style={{ fontWeight: 600 }}>{detailsModalMatch.startTime}</div>
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>FORMAT & SKILL</Text>
                        <div style={{ fontWeight: 600 }}>{detailsModalMatch.matchFormat} ({detailsModalMatch.skillLevel})</div>
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>ENTRY FEE</Text>
                        <div style={{ fontWeight: 700, color: '#1A1814' }}>
                          {detailsModalMatch.feePerPlayer > 0 ? `PKR ${detailsModalMatch.feePerPlayer}` : 'FREE'}
                        </div>
                      </div>
                    </div>

                    <div style={{ background: '#FFFFFF', padding: '14px', borderRadius: '10px', marginBottom: '20px' }}>
                      <Text strong style={{ display: 'block', marginBottom: '4px' }}>Match Guidelines:</Text>
                      <Text style={{ color: '#1A1814' }}>{detailsModalMatch.rulesNotes || 'Standard match rules apply.'}</Text>
                    </div>

                    {/* OpenStreetMap Preview */}
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
                        📍 Venue Location (OpenStreetMap)
                      </div>
                      <OpenStreetMap
                        height="200px"
                        center={[detailsModalMatch.latitude || 31.4820, detailsModalMatch.longitude || 74.3210]}
                        zoom={14}
                        markers={[detailsModalMatch]}
                      />
                    </div>
                  </div>
                )
              },
              {
                key: 'participants',
                label: `Confirmed Participants (${detailsModalMatch.confirmedPlayers}/${detailsModalMatch.requiredPlayers})`,
                children: (
                  <div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {detailsModalMatch.participants?.map((p, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            background: '#FFFFFF',
                            padding: '10px 14px',
                            borderRadius: '10px',
                            border: '1px solid #E2D9C8'
                          }}
                        >
                          <Space>
                            <Avatar src={p.avatar} style={{ backgroundColor: '#1F7A45' }}>
                              {p.name.charAt(0)}
                            </Avatar>
                            <div>
                              <Text strong style={{ color: '#1A1814' }}>{p.name}</Text>
                              <div style={{ fontSize: '12px', color: '#1A1814' }}>{p.position || 'Player'}</div>
                            </div>
                          </Space>
                          <Tag color={p.role?.includes('Captain') ? 'gold' : 'blue'}>
                            {p.role}
                          </Tag>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              },
              detailsModalMatch.result && {
                key: 'result',
                label: 'Final Match Result',
                children: (
                  <div style={{ background: '#FFFFFF', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
                    <Tag color="#1F7A45" style={{ fontWeight: 700, fontSize: '13px', padding: '4px 12px' }}>
                      COMPLETED
                    </Tag>
                    <Title level={4} style={{ color: '#1A1814', marginTop: '12px' }}>
                      {detailsModalMatch.result.summary}
                    </Title>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#1A1814' }}>
                      {detailsModalMatch.result.scoreSideA} vs {detailsModalMatch.result.scoreSideB}
                    </div>
                    {detailsModalMatch.result.potmName && (
                      <div style={{ marginTop: '12px', color: '#1A1814', fontWeight: 600 }}>
                        ⭐ Player of the Match: {detailsModalMatch.result.potmName}
                      </div>
                    )}
                  </div>
                )
              }
            ].filter(Boolean)}
          />
        </Modal>
      )}

      {/* ========================================================================
          MODAL 3: PUBLISH MATCH RESULT
          ======================================================================== */}
      {resultModalMatch && (
        <Modal
          title={`Publish Results: ${resultModalMatch.title}`}
          open={!!resultModalMatch}
          onCancel={() => setResultModalMatch(null)}
          footer={null}
          width={520}
          centered
        >
          <Form form={resultForm} layout="vertical" onFinish={handlePublishResult}>
            <Form.Item label="Winning Side / Team" name="winnerTeam" rules={[{ required: true }]}>
              <Input placeholder="e.g. Lahore Badshahs or Side A" />
            </Form.Item>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item label="Side A Score" name="scoreSideA" rules={[{ required: true }]}>
                  <Input placeholder="e.g. 184/5 (20.0)" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Side B Score" name="scoreSideB" rules={[{ required: true }]}>
                  <Input placeholder="e.g. 172/9 (20.0)" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item label="Result Summary" name="summary" rules={[{ required: true }]}>
              <Input placeholder="e.g. Lahore Badshahs won by 12 runs" />
            </Form.Item>
            <Form.Item label="Player of the Match" name="potmName">
              <Input placeholder="e.g. Hamza Tariq (74* & 2/22)" />
            </Form.Item>
            <Button type="primary" htmlType="submit" block size="large" style={{ backgroundColor: '#1F7A45' }}>
              Confirm & Publish Results
            </Button>
          </Form>
        </Modal>
      )}
    </div>
  );
};

export default MatchesPage;
