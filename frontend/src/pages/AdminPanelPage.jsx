import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  Tag,
  Space,
  Table,
  Statistic,
  Tabs,
  Badge,
  Input,
  Select,
  Progress,
  Modal,
  message,
  Switch
} from 'antd';
import {
  SafetyCertificateOutlined,
  UserOutlined,
  TrophyOutlined,
  EnvironmentOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  StopOutlined,
  SearchOutlined,
  SettingOutlined,
  BarChartOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_USERS, MOCK_MATCHES, MOCK_TOURNAMENTS, MOCK_FACILITIES } from '../api/mockData';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

export const AdminPanelPage = () => {
  const [users, setUsers] = useState(MOCK_USERS);
  const [userSearch, setUserSearch] = useState('');
  const [reportedQueue, setReportedQueue] = useState([
    { id: 1, type: 'Post', reason: 'Unsportsmanlike conduct in match discussion', reportedBy: 'Zainab Fatima', date: '2 hours ago', status: 'pending' },
    { id: 2, type: 'Match', reason: 'Disputed tournament result score', reportedBy: 'Umer Farooq', date: '5 hours ago', status: 'pending' }
  ]);

  const handleToggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const newStatus = u.status === 'suspended' ? 'active' : 'suspended';
          message.info(`User ${u.name} status changed to ${newStatus}`);
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  const handleResolveReport = (id) => {
    setReportedQueue((prev) => prev.filter((r) => r.id !== id));
    message.success('Report resolved and actioned.');
  };

  const filteredUsers = users.filter(
    (u) =>
      !userSearch ||
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.city.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            SUPER ADMINISTRATOR CONSOLE
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Pakistan Sports Portal Administration
          </Title>
          <Text type="secondary">
            Nationwide sports governance, moderation queue, user verification, and platform telemetry.
          </Text>
        </div>

        <Tag color="red" style={{ fontSize: '14px', padding: '6px 14px', fontWeight: 700 }}>
          <SafetyCertificateOutlined /> Root Authority Active
        </Tag>
      </div>

      {/* Analytics KPIs */}
      <Row gutter={[20, 20]} style={{ marginBottom: '32px' }}>
        <Col xs={12} sm={8} lg={4}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Total Users" value={10420} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} lg={4}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Matches Tracked" value={1312} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<CalendarOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} lg={4}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Tournaments" value={158} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<TrophyOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} lg={4}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Active Clubs" value={486} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} lg={4}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Grounds & Turfs" value={142} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<EnvironmentOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={8} lg={4}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Reported Items" value={reportedQueue.length} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<WarningOutlined />} />
          </Card>
        </Col>
      </Row>

      {/* Main Admin Tabs */}
      <Tabs
        defaultActiveKey="analytics"
        items={[
          {
            key: 'analytics',
            label: 'Platform Analytics & Distribution',
            children: (
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                  <Card title="Player Demographics by Pakistani Cities" style={{ borderRadius: '14px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {[
                        { city: 'Lahore (Punjab)', count: 4200, percent: 40 },
                        { city: 'Karachi (Sindh)', count: 3400, percent: 32 },
                        { city: 'Islamabad / Rawalpindi', count: 1800, percent: 18 },
                        { city: 'Faisalabad (Punjab)', count: 620, percent: 6 },
                        { city: 'Peshawar & Quetta', count: 400, percent: 4 }
                      ].map((item, idx) => (
                        <div key={idx}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                            <Text strong>{item.city}</Text>
                            <span style={{ color: '#1A1814' }}>{item.count} Athletes ({item.percent}%)</span>
                          </div>
                          <Progress percent={item.percent} strokeColor="#1F7A45" />
                        </div>
                      ))}
                    </div>
                  </Card>
                </Col>

                <Col xs={24} lg={12}>
                  <Card title="Activity Share by Sport" style={{ borderRadius: '14px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {[
                        { sport: 'Tape-ball & Hard-ball Cricket', percent: 62, color: '#1A1814' },
                        { sport: 'Football / Futsal 5v5 & 7v7', percent: 22, color: '#1A1814' },
                        { sport: 'Badminton (Singles / Doubles)', percent: 10, color: '#1A1814' },
                        { sport: 'Tennis, Padel & Squash', percent: 6, color: '#1A1814' }
                      ].map((item, idx) => (
                        <div key={idx}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                            <Text strong>{item.sport}</Text>
                            <span style={{ color: '#1A1814' }}>{item.percent}%</span>
                          </div>
                          <Progress percent={item.percent} strokeColor={item.color} />
                        </div>
                      ))}
                    </div>
                  </Card>
                </Col>
              </Row>
            )
          },
          {
            key: 'users',
            label: 'User & Role Management',
            children: (
              <Card style={{ borderRadius: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', gap: '12px' }}>
                  <Input
                    prefix={<SearchOutlined />}
                    placeholder="Search user by name or city..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    style={{ maxWidth: 320 }}
                  />
                  <Button type="primary" style={{ backgroundColor: '#1F7A45' }}>Export Users CSV</Button>
                </div>
                <Table
                  dataSource={filteredUsers.map((u) => ({ ...u, key: u.id }))}
                  columns={[
                    { title: 'User ID', dataIndex: 'uuid', key: 'id' },
                    { title: 'Full Name', dataIndex: 'name', key: 'name', render: (n) => <Text strong>{n}</Text> },
                    { title: 'City', dataIndex: 'city', key: 'city' },
                    {
                      title: 'Roles',
                      dataIndex: 'roles',
                      key: 'roles',
                      render: (roles) => (
                        <Space>
                          {roles?.map((r, i) => (
                            <Tag key={i} color="blue">{r}</Tag>
                          ))}
                        </Space>
                      )
                    },
                    {
                      title: 'Status',
                      key: 'status',
                      render: (_, record) => (
                        <Tag color={record.status === 'suspended' ? 'error' : 'success'}>
                          {record.status === 'suspended' ? 'Suspended' : 'Active'}
                        </Tag>
                      )
                    },
                    {
                      title: 'Action',
                      key: 'act',
                      render: (_, record) => (
                        <Button
                          size="small"
                          danger={record.status !== 'suspended'}
                          onClick={() => handleToggleUserStatus(record.id)}
                        >
                          {record.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                        </Button>
                      )
                    }
                  ]}
                  pagination={{ pageSize: 5 }}
                />
              </Card>
            )
          },
          {
            key: 'reports',
            label: `Reported Content (${reportedQueue.length})`,
            children: (
              <Card style={{ borderRadius: '14px' }}>
                {reportedQueue.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#1A1814' }}>
                    <CheckCircleOutlined style={{ fontSize: '36px', marginBottom: '10px' }} />
                    <Title level={4}>Moderation Queue Clear</Title>
                    <Text type="secondary">All user reports and disputed scores have been actioned.</Text>
                  </div>
                ) : (
                  <Table
                    dataSource={reportedQueue.map((r) => ({ ...r, key: r.id }))}
                    columns={[
                      { title: 'Entity', dataIndex: 'type', key: 't', render: (t) => <Tag color="red">{t}</Tag> },
                      { title: 'Reason', dataIndex: 'reason', key: 'r', render: (r) => <Text strong>{r}</Text> },
                      { title: 'Reported By', dataIndex: 'reportedBy', key: 'by' },
                      { title: 'Timestamp', dataIndex: 'date', key: 'd' },
                      {
                        title: 'Action',
                        key: 'act',
                        render: (_, record) => (
                          <Space>
                            <Button size="small" type="primary" onClick={() => handleResolveReport(record.id)}>
                              Resolve & Dismiss
                            </Button>
                            <Button size="small" danger onClick={() => handleResolveReport(record.id)}>
                              Remove Entity
                            </Button>
                          </Space>
                        )
                      }
                    ]}
                    pagination={false}
                  />
                )}
              </Card>
            )
          },
          {
            key: 'settings',
            label: 'System & API Settings',
            children: (
              <Card style={{ borderRadius: '14px' }}>
                <Title level={4}>Portal Settings</Title>
                <Paragraph type="secondary">
                  CodeIgniter 4 MySQL RESTful API bridge status and third-party integrations:
                </Paragraph>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '600px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <Text strong>CodeIgniter 4 REST API Bridge</Text>
                      <div style={{ fontSize: '12px', color: '#1A1814' }}>Target URL: http://localhost:8080/api/v1</div>
                    </div>
                    <Tag color="success">STANDALONE DEMO READY</Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <Text strong>OpenStreetMap Leaflet Service</Text>
                      <div style={{ fontSize: '12px', color: '#1A1814' }}>Standard Tile Server OSM Active</div>
                    </div>
                    <Tag color="success">ACTIVE</Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <Text strong>Firebase Cloud Messaging (FCM)</Text>
                      <div style={{ fontSize: '12px', color: '#1A1814' }}>Push notification token dispatch handler</div>
                    </div>
                    <Tag color="processing">ENABLED</Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <Text strong>YouTube Live Stream Embed</Text>
                      <div style={{ fontSize: '12px', color: '#1A1814' }}>IFrame Player API & Score Overlay</div>
                    </div>
                    <Tag color="success">CONNECTED</Tag>
                  </div>
                </div>
              </Card>
            )
          }
        ]}
      />
    </div>
  );
};

export default AdminPanelPage;
