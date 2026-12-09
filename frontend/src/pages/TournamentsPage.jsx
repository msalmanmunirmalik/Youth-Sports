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
  Typography,
  Table,
  Tabs,
  Space,
  Avatar,
  message,
  Divider
} from 'antd';
import {
  TrophyOutlined,
  PlusOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  CheckCircleFilled,
  SearchOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_CITIES, MOCK_SPORTS } from '../api/mockData';
import { TournamentCard } from '../components/TournamentCard';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export const TournamentsPage = () => {
  const { user } = useAuth();
  const { triggerPushAlert } = useNotifications();

  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedSport, setSelectedSport] = useState('All Sports');

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailsModalTourn, setDetailsModalTourn] = useState(null);

  const [form] = Form.useForm();

  const fetchTournaments = async () => {
    setLoading(true);
    try {
      const res = await apiClient.request('/tournaments');
      if (res.success) {
        setTournaments(res.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const handleCreateSubmit = async (values) => {
    try {
      const payload = {
        title: values.title,
        sport: values.sport,
        format: values.format,
        city: values.city,
        venue: values.venue,
        startDate: values.dates ? values.dates[0].format('YYYY-MM-DD') : '2026-11-20',
        endDate: values.dates ? values.dates[1].format('YYYY-MM-DD') : '2026-11-30',
        registrationDeadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : '2026-11-15',
        maxTeams: values.maxTeams,
        entryFee: values.entryFee || 0,
        prizePool: values.prizePool || 0,
        rules: values.rules
      };

      const res = await apiClient.request('/tournaments', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (res.success) {
        message.success('Tournament created and registration opened!');
        triggerPushAlert('Tournament Hosted', `"${values.title}" has been published.`);
        form.resetFields();
        setCreateModalOpen(false);
        fetchTournaments();
      }
    } catch (err) {
      message.error(err.message || 'Failed to create tournament');
    }
  };

  const filteredTournaments = tournaments.filter((t) => {
    const matchesCity = selectedCity === 'All Cities' || t.city === selectedCity;
    const matchesSport = selectedSport === 'All Sports' || t.sport === selectedSport;
    const matchesQuery = !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSport && matchesQuery;
  });

  // Table columns for Points Table / Standings
  const standingsColumns = [
    { title: 'Pos', dataIndex: 'position', key: 'pos', width: 60, render: (p) => <b>#{p}</b> },
    { title: 'Team', dataIndex: 'team', key: 'team', render: (t) => <Text strong>{t}</Text> },
    { title: 'P', dataIndex: 'played', key: 'p', align: 'center' },
    { title: 'W', dataIndex: 'won', key: 'w', align: 'center' },
    { title: 'L', dataIndex: 'lost', key: 'l', align: 'center' },
    { title: 'NRR / GD', dataIndex: 'nrr', key: 'nrr', align: 'center', render: (val, record) => val || record.gd || '-' },
    { title: 'PTS', dataIndex: 'points', key: 'pts', align: 'center', render: (pts) => <Tag color="#1F7A45" style={{ fontWeight: 700 }}>{pts}</Tag> }
  ];

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            PAKISTAN SPORTS LEAGUES & CUPS
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Tournaments & Championships
          </Title>
          <Text type="secondary">
            Compete for prize pools, generate fixtures, and track real-time standings across Pakistan.
          </Text>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setCreateModalOpen(true)}
          style={{ fontWeight: 600, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
        >
          Host a Tournament
        </Button>
      </div>

      {/* Filter Bar */}
      <Card style={{ borderRadius: '16px', marginBottom: '32px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '20px' }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={10}>
            <Input
              prefix={<SearchOutlined style={{ color: '#1A1814' }} />}
              placeholder="Search tournaments by name or city..."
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

      {/* Tournaments Grid */}
      <Row gutter={[24, 24]}>
        {filteredTournaments.map((t) => (
          <Col xs={24} md={12} lg={8} key={t.id}>
            <TournamentCard
              tournament={t}
              onViewDetails={(tourn) => setDetailsModalTourn(tourn)}
            />
          </Col>
        ))}
      </Row>

      {/* ========================================================================
          MODAL 1: CREATE TOURNAMENT WIZARD
          ======================================================================== */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>Host a Tournament</span>
          </div>
        }
        open={createModalOpen}
        onCancel={() => setCreateModalOpen(false)}
        footer={null}
        width={620}
        centered
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateSubmit}
          initialValues={{
            sport: 'Cricket',
            format: 'group_stage',
            city: user?.city || 'Lahore',
            maxTeams: 16,
            entryFee: 10000,
            prizePool: 300000
          }}
        >
          <Form.Item label="Tournament Title" name="title" rules={[{ required: true }]}>
            <Input placeholder="e.g. All Pakistan Super Tape-ball Cup 2026" />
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
              <Form.Item label="Tournament Format" name="format" rules={[{ required: true }]}>
                <Select>
                  <Option value="group_stage">Group Stage + Knockout</Option>
                  <Option value="knockout">Pure Knockout</Option>
                  <Option value="round_robin">Round Robin</Option>
                  <Option value="league">League Table</Option>
                </Select>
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
              <Form.Item label="Venue / Grounds" name="venue" rules={[{ required: true }]}>
                <Input placeholder="e.g. DHA Sports Complex Phase 5" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Tournament Dates" name="dates">
                <DatePicker.RangePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Registration Deadline" name="deadline">
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={8}>
              <Form.Item label="Max Teams" name="maxTeams">
                <InputNumber min={4} max={64} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Entry Fee (PKR)" name="entryFee">
                <InputNumber min={0} step={1000} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Prize Pool (PKR)" name="prizePool">
                <InputNumber min={0} step={10000} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Rules & Regulations" name="rules">
            <TextArea rows={3} placeholder="Format details, overs per side, referee authority, protest guidelines..." />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            style={{ height: '46px', fontSize: '16px', fontWeight: 700, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
          >
            Launch Tournament & Open Registrations
          </Button>
        </Form>
      </Modal>

      {/* ========================================================================
          MODAL 2: TOURNAMENT DETAILS (STANDINGS & FIXTURES)
          ======================================================================== */}
      {detailsModalTourn && (
        <Modal
          title={
            <div>
              <Tag color="#1F7A45">{detailsModalTourn.sport}</Tag>
              <span style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>
                {detailsModalTourn.title}
              </span>
            </div>
          }
          open={!!detailsModalTourn}
          onCancel={() => setDetailsModalTourn(null)}
          footer={[
            <Button
              key="reg"
              type="primary"
              style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
              onClick={() => {
                message.success(`Registration request submitted for "${detailsModalTourn.title}"!`);
                triggerPushAlert('Registration Submitted', `Registered team for ${detailsModalTourn.title}.`);
                setDetailsModalTourn(null);
              }}
            >
              Register My Team
            </Button>,
            <Button key="close" onClick={() => setDetailsModalTourn(null)}>
              Close
            </Button>
          ]}
          width={750}
          centered
        >
          <Tabs
            defaultActiveKey="standings"
            items={[
              {
                key: 'standings',
                label: 'Points Table / Standings',
                children: (
                  <div>
                    {detailsModalTourn.standings && detailsModalTourn.standings.length > 0 ? (
                      <Table
                        columns={standingsColumns}
                        dataSource={detailsModalTourn.standings.map((s, idx) => ({ ...s, key: idx }))}
                        pagination={false}
                        size="small"
                      />
                    ) : (
                      <Card style={{ textAlign: 'center', background: '#FFFFFF' }}>
                        Standings table will update once tournament matches commence.
                      </Card>
                    )}
                  </div>
                )
              },
              {
                key: 'fixtures',
                label: 'Fixtures & Results',
                children: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {detailsModalTourn.fixtures && detailsModalTourn.fixtures.length > 0 ? (
                      detailsModalTourn.fixtures.map((f) => (
                        <Card key={f.id} size="small" style={{ borderRadius: '10px', border: '1px solid #E2D9C8' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Tag color="blue">{f.round}</Tag>
                            <span style={{ fontSize: '12px', color: '#1A1814' }}>{f.date} • {f.venue}</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                            <Text strong style={{ fontSize: '14px' }}>{f.teamA} {f.scoreA ? `(${f.scoreA})` : ''}</Text>
                            <Tag color={f.status === 'completed' ? 'success' : 'processing'}>
                              {f.status === 'completed' ? 'FINAL' : 'SCHEDULED'}
                            </Tag>
                            <Text strong style={{ fontSize: '14px' }}>{f.teamB} {f.scoreB ? `(${f.scoreB})` : ''}</Text>
                          </div>
                          {f.winner && (
                            <div style={{ fontSize: '12px', color: '#1A1814', fontWeight: 600, marginTop: '6px' }}>
                              🏆 Winner: {f.winner}
                            </div>
                          )}
                        </Card>
                      ))
                    ) : (
                      <Card style={{ textAlign: 'center', background: '#FFFFFF' }}>
                        Fixtures schedule will be released after registration deadline.
                      </Card>
                    )}
                  </div>
                )
              },
              {
                key: 'rules',
                label: 'Tournament Overview & Rules',
                children: (
                  <div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>PRIZE POOL</Text>
                        <div style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>
                          PKR {detailsModalTourn.prizePool?.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>ENTRY FEE</Text>
                        <div style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>
                          PKR {detailsModalTourn.entryFee?.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <Paragraph style={{ lineHeight: 1.6, color: '#1A1814' }}>
                      {detailsModalTourn.rules}
                    </Paragraph>
                    <Divider style={{ margin: '14px 0' }} />
                    <Text strong>Official Sponsors:</Text>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                      {detailsModalTourn.sponsors?.map((sp, idx) => (
                        <Tag key={idx} color="purple">{sp}</Tag>
                      ))}
                    </div>
                  </div>
                )
              }
            ]}
          />
        </Modal>
      )}
    </div>
  );
};

export default TournamentsPage;
