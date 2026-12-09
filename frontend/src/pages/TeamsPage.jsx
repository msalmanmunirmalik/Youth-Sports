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
  Avatar,
  Typography,
  Table,
  Space,
  message,
  Tabs
} from 'antd';
import {
  TeamOutlined,
  PlusOutlined,
  SearchOutlined,
  CheckCircleFilled,
  UserOutlined,
  EnvironmentOutlined,
  TrophyOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_CITIES, MOCK_SPORTS } from '../api/mockData';
import { TeamCard } from '../components/TeamCard';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export const TeamsPage = () => {
  const { user } = useAuth();
  const { triggerPushAlert } = useNotifications();

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedSport, setSelectedSport] = useState('All Sports');

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [profileModalTeam, setProfileModalTeam] = useState(null);

  const [form] = Form.useForm();

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const res = await apiClient.request('/teams');
      if (res.success) {
        setTeams(res.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleCreateSubmit = async (values) => {
    try {
      const res = await apiClient.request('/teams', {
        method: 'POST',
        body: JSON.stringify(values)
      });
      if (res.success) {
        message.success(`Team "${values.name}" created successfully!`);
        triggerPushAlert('Team Created', `"${values.name}" has been registered.`);
        form.resetFields();
        setCreateModalOpen(false);
        fetchTeams();
      }
    } catch (err) {
      message.error(err.message || 'Failed to create team');
    }
  };

  const filteredTeams = teams.filter((t) => {
    const matchesCity = selectedCity === 'All Cities' || t.city === selectedCity;
    const matchesSport = selectedSport === 'All Sports' || t.sport === selectedSport;
    const matchesQuery = !searchQuery || t.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSport && matchesQuery;
  });

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            PAKISTAN SPORTS CLUBS
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Sports Teams & Clubs
          </Title>
          <Text type="secondary">
            Discover established sports clubs, join open rosters, or form a new team with local talent.
          </Text>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setCreateModalOpen(true)}
          style={{ fontWeight: 600, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
        >
          Create a Team
        </Button>
      </div>

      {/* Filter Bar */}
      <Card style={{ borderRadius: '16px', marginBottom: '32px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '20px' }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={10}>
            <Input
              prefix={<SearchOutlined style={{ color: '#1A1814' }} />}
              placeholder="Search teams by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} md={7}>
            <Select style={{ width: '100%' }} value={selectedCity} onChange={setSelectedCity}>
              {MOCK_CITIES.map((c) => (
                <Option key={c} value={c}>{c}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} md={7}>
            <Select style={{ width: '100%' }} value={selectedSport} onChange={setSelectedSport}>
              <Option value="All Sports">All Sports</Option>
              {MOCK_SPORTS.map((s) => (
                <Option key={s.id} value={s.name}>{s.name}</Option>
              ))}
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Teams Grid */}
      <Row gutter={[24, 24]}>
        {filteredTeams.map((team) => (
          <Col xs={24} md={12} lg={8} key={team.id}>
            <TeamCard
              team={team}
              onViewProfile={(t) => setProfileModalTeam(t)}
            />
          </Col>
        ))}
      </Row>

      {/* ========================================================================
          MODAL 1: CREATE TEAM WIZARD
          ======================================================================== */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>Create Sports Team</span>
          </div>
        }
        open={createModalOpen}
        onCancel={() => setCreateModalOpen(false)}
        footer={null}
        width={560}
        centered
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateSubmit}
          initialValues={{
            sport: 'Cricket',
            city: user?.city || 'Lahore',
            recruitmentStatus: 'open'
          }}
        >
          <Form.Item label="Team Name" name="name" rules={[{ required: true }]}>
            <Input placeholder="e.g. Lahore Badshahs Cricket Club" />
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
              <Form.Item label="Home City" name="city" rules={[{ required: true }]}>
                <Select>
                  {MOCK_CITIES.filter((c) => c !== 'All Cities').map((city) => (
                    <Option key={city} value={city}>{city}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Home Ground / Training Arena" name="homeGround">
            <Input placeholder="e.g. Model Town Ground C-Block" />
          </Form.Item>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Recruitment Status" name="recruitmentStatus">
                <Select>
                  <Option value="open">Open for Players</Option>
                  <Option value="by_trial">Trials Only</Option>
                  <Option value="closed">Roster Full</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Team Logo URL (Optional)" name="logo">
                <Input placeholder="https://..." />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Team Bio & Description" name="description">
            <TextArea rows={3} placeholder="Team history, achievements, and training schedule..." />
          </Form.Item>

          <Form.Item label="Recruitment Requirements" name="recruitmentNotes">
            <Input placeholder="e.g. Looking for an express fast bowler and wicketkeeper" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            style={{ height: '46px', fontSize: '16px', fontWeight: 700, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
          >
            Create Team & Appoint Captain
          </Button>
        </Form>
      </Modal>

      {/* ========================================================================
          MODAL 2: TEAM PROFILE & ROSTER
          ======================================================================== */}
      {profileModalTeam && (
        <Modal
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Avatar src={profileModalTeam.logo} style={{ backgroundColor: '#1F7A45' }}>
                {profileModalTeam.name.charAt(0)}
              </Avatar>
              <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>
                {profileModalTeam.name}
              </span>
            </div>
          }
          open={!!profileModalTeam}
          onCancel={() => setProfileModalTeam(null)}
          footer={[
            profileModalTeam.recruitmentStatus === 'open' && (
              <Button
                key="join"
                type="primary"
                style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
                onClick={() => {
                  message.success(`Application sent to ${profileModalTeam.name} manager!`);
                  triggerPushAlert('Roster Application', `Applied to join ${profileModalTeam.name}.`);
                  setProfileModalTeam(null);
                }}
              >
                Apply to Join Team
              </Button>
            ),
            <Button key="close" onClick={() => setProfileModalTeam(null)}>
              Close
            </Button>
          ]}
          width={650}
          centered
        >
          <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '12px', marginBottom: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', textAlign: 'center', gap: '8px' }}>
              <div>
                <Text type="secondary" style={{ fontSize: '11px' }}>SPORT</Text>
                <div style={{ fontWeight: 700 }}>{profileModalTeam.sport}</div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: '11px' }}>CITY</Text>
                <div style={{ fontWeight: 700 }}>{profileModalTeam.city}</div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: '11px' }}>MATCHES</Text>
                <div style={{ fontWeight: 700, color: '#1A1814' }}>{profileModalTeam.stats?.matchesPlayed || 0}</div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: '11px' }}>WIN RATE</Text>
                <div style={{ fontWeight: 700, color: '#1A1814' }}>{profileModalTeam.stats?.winRate || '0%'}</div>
              </div>
            </div>
          </div>

          <Paragraph style={{ lineHeight: 1.6, color: '#1A1814', marginBottom: '20px' }}>
            {profileModalTeam.description}
          </Paragraph>

          <Title level={5}>Active Team Roster</Title>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {profileModalTeam.roster?.map((m) => (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: '#FFFFFF',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid #E2D9C8'
                }}
              >
                <Space>
                  <Avatar style={{ backgroundColor: '#1F7A45' }}>
                    #{m.jersey || '1'}
                  </Avatar>
                  <div>
                    <Text strong style={{ color: '#1A1814' }}>{m.name}</Text>
                    <div style={{ fontSize: '12px', color: '#1A1814' }}>{m.role}</div>
                  </div>
                </Space>
                <Tag color={m.role.includes('Captain') ? 'gold' : 'blue'}>
                  {m.role.includes('Captain') ? 'Captain' : 'Player'}
                </Tag>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default TeamsPage;
