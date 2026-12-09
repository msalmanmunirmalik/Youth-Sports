import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Select,
  Badge,
  message
} from 'antd';
import {
  TeamOutlined,
  TrophyOutlined,
  ShopOutlined,
  EnvironmentOutlined,
  BankOutlined,
  PlusOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { useAuth, ROLE_LABELS } from '../context/AuthContext';
import {
  MOCK_TEAMS,
  MOCK_TOURNAMENTS,
  MOCK_FACILITIES,
  MOCK_MARKETPLACE
} from '../api/mockData';

const { Title, Text } = Typography;
const { Option } = Select;

export const OrganizationDashboardPage = () => {
  const { role = 'team_manager' } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [bookings, setBookings] = useState([
    { id: 1, customer: 'Hamza Tariq', date: '2026-10-24', time: '19:30 - 22:30', amount: 'PKR 13,500', status: 'confirmed' },
    { id: 2, customer: 'Babar Ali Khan', date: '2026-10-25', time: '18:00 - 20:00', amount: 'PKR 7,000', status: 'pending' }
  ]);

  const handleConfirmBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'confirmed' } : b))
    );
    message.success('Booking confirmed! Notification sent to customer.');
  };

  const renderDashboardContent = () => {
    switch (role) {
      case 'team_manager':
        return (
          <div>
            <Row gutter={[20, 20]} style={{ marginBottom: '24px' }}>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Managed Teams" value={1} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Roster Strength" value={14} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Win Rate" value="73.8%" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Pending Tryouts" value={3} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
            </Row>

            <Card title="Team Squad & Roster Management: Lahore Badshahs CC" style={{ borderRadius: '14px', marginBottom: '24px' }}>
              <Table
                dataSource={MOCK_TEAMS[0].roster.map((r) => ({ ...r, key: r.id }))}
                columns={[
                  { title: 'Jersey', dataIndex: 'jersey', key: 'j', render: (j) => <Tag color="#1F7A45">#{j}</Tag> },
                  { title: 'Player Name', dataIndex: 'name', key: 'n', render: (n) => <Text strong>{n}</Text> },
                  { title: 'Position / Role', dataIndex: 'role', key: 'r' },
                  { title: 'Status', key: 's', render: () => <Tag color="success">Active</Tag> },
                  { title: 'Action', key: 'act', render: () => <Button size="small">Edit Role</Button> }
                ]}
                pagination={false}
              />
            </Card>
          </div>
        );

      case 'tournament_organizer':
        return (
          <div>
            <Row gutter={[20, 20]} style={{ marginBottom: '24px' }}>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Tournaments" value={2} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Total Teams" value={22} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Prize Pool" value="PKR 750,000" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Fixtures Generated" value={18} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
            </Row>

            <Card title="Tournament Management: All Pakistan Tape-ball T20 Cup" style={{ borderRadius: '14px' }}>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <Button type="primary" style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}>Auto-Generate Fixtures</Button>
                <Button>Update Points Table</Button>
                <Button>Export Scores Sheet</Button>
              </div>
              <Table
                dataSource={MOCK_TOURNAMENTS[0].standings.map((s, idx) => ({ ...s, key: idx }))}
                columns={[
                  { title: 'Pos', dataIndex: 'position', key: 'p' },
                  { title: 'Team', dataIndex: 'team', key: 't', render: (t) => <Text strong>{t}</Text> },
                  { title: 'P', dataIndex: 'played', key: 'pl' },
                  { title: 'W', dataIndex: 'won', key: 'w' },
                  { title: 'L', dataIndex: 'lost', key: 'l' },
                  { title: 'Points', dataIndex: 'points', key: 'pts', render: (p) => <Tag color="#1F7A45">{p}</Tag> }
                ]}
                pagination={false}
              />
            </Card>
          </div>
        );

      case 'facility_owner':
        return (
          <div>
            <Row gutter={[20, 20]} style={{ marginBottom: '24px' }}>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Facilities" value={1} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Booked Hours" value="48 hrs" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Monthly Revenue" value="PKR 216,000" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Average Rating" value="4.9 / 5.0" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
            </Row>

            <Card title="Ground Booking Requests: DHA Sports Complex Phase 5" style={{ borderRadius: '14px' }}>
              <Table
                dataSource={bookings.map((b) => ({ ...b, key: b.id }))}
                columns={[
                  { title: 'Customer', dataIndex: 'customer', key: 'c', render: (c) => <Text strong>{c}</Text> },
                  { title: 'Date', dataIndex: 'date', key: 'd' },
                  { title: 'Time Slot', dataIndex: 'time', key: 't' },
                  { title: 'Amount', dataIndex: 'amount', key: 'a' },
                  {
                    title: 'Status',
                    dataIndex: 'status',
                    key: 's',
                    render: (s) => (
                      <Tag color={s === 'confirmed' ? 'success' : 'warning'}>{s.toUpperCase()}</Tag>
                    )
                  },
                  {
                    title: 'Action',
                    key: 'act',
                    render: (_, record) => (
                      record.status === 'pending' ? (
                        <Button type="primary" size="small" onClick={() => handleConfirmBooking(record.id)}>
                          Confirm
                        </Button>
                      ) : (
                        <Text type="secondary">Confirmed</Text>
                      )
                    )
                  }
                ]}
                pagination={false}
              />
            </Card>
          </div>
        );

      case 'business':
        return (
          <div>
            <Row gutter={[20, 20]} style={{ marginBottom: '24px' }}>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Active Listings" value={4} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Customer Inquiries" value={83} valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Total Sales" value="PKR 420,000" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card><Statistic title="Store Rating" value="4.9 / 5.0" valueStyle={{ color: '#1A1814', fontWeight: 800 }} /></Card>
              </Col>
            </Row>

            <Card title="Product & Service Listings: Sialkot Sports Gear Co." style={{ borderRadius: '14px' }}>
              <Table
                dataSource={MOCK_MARKETPLACE.slice(0, 3).map((m) => ({ ...m, key: m.id }))}
                columns={[
                  { title: 'Item Title', dataIndex: 'title', key: 't', render: (t) => <Text strong>{t}</Text> },
                  { title: 'Category', dataIndex: 'category', key: 'c', render: (c) => <Tag color="blue">{c}</Tag> },
                  { title: 'Price', dataIndex: 'price', key: 'p', render: (p) => `PKR ${p.toLocaleString()}` },
                  { title: 'Inquiries', dataIndex: 'inquiries', key: 'inq', render: (i) => <Badge count={i} style={{ backgroundColor: '#1F7A45' }} /> },
                  { title: 'Action', key: 'act', render: () => <Button size="small">Edit Listing</Button> }
                ]}
                pagination={false}
              />
            </Card>
          </div>
        );

      default:
        return (
          <Card style={{ textAlign: 'center', padding: '40px' }}>
            <Title level={4}>Select an Organization View</Title>
            <Text type="secondary">Switch roles to access dedicated management capabilities.</Text>
          </Card>
        );
    }
  };

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            ORGANIZATION MANAGEMENT PORTAL
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            {ROLE_LABELS[role]?.label || 'Organization'} Dashboard
          </Title>
          <Text type="secondary">
            Manage squads, fixtures, ground slots, student cohorts, or commercial marketplace catalog.
          </Text>
        </div>

        <Space wrap>
          <Select
            value={role}
            onChange={(r) => navigate(`/organization/${r}`)}
            style={{ width: 220 }}
          >
            <Option value="team_manager">👥 Team Manager Portal</Option>
            <Option value="tournament_organizer">🏆 Tournament Organizer</Option>
            <Option value="facility_owner">🏟️ Facility Owner Portal</Option>
            <Option value="business">🛍️ Sports Merchant Portal</Option>
          </Select>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Athlete Dashboard
          </Button>
        </Space>
      </div>

      {renderDashboardContent()}
    </div>
  );
};

export default OrganizationDashboardPage;
