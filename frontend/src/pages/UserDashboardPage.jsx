import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  Tag,
  Space,
  Avatar,
  Table,
  Statistic,
  Badge,
  Divider,
  Tabs
} from 'antd';
import {
  TrophyOutlined,
  CalendarOutlined,
  TeamOutlined,
  PlusOutlined,
  CheckCircleFilled,
  EnvironmentOutlined,
  FireOutlined,
  UserOutlined,
  BellOutlined,
  SwapOutlined
} from '@ant-design/icons';
import { useAuth, ROLE_LABELS } from '../context/AuthContext';
import {
  MOCK_MATCHES,
  MOCK_TEAMS,
  MOCK_TOURNAMENTS,
  MOCK_NOTIFICATIONS,
  MOCK_USERS
} from '../api/mockData';
import { MatchCard } from '../components/MatchCard';

const { Title, Text, Paragraph } = Typography;

export const UserDashboardPage = () => {
  const navigate = useNavigate();
  const { user, activeRole, switchRole } = useAuth();

  // Upcoming matches where user is playing/captain
  const myUpcomingMatches = MOCK_MATCHES.filter((m) => m.status === 'upcoming').slice(0, 2);
  const myTeams = MOCK_TEAMS.slice(0, 2);
  const myTournaments = MOCK_TOURNAMENTS.slice(0, 2);
  const recommendedMatches = MOCK_MATCHES.slice(2, 4);

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Welcome Banner */}
      <Card
        style={{
          borderRadius: '20px',
          background: '#FFFFFF',
          color: '#1A1814',
          border: '1px solid #E2D9C8',
          marginBottom: '32px',
          border: 'none',
          boxShadow: '0 10px 25px rgba(1, 65, 28, 0.15)'
        }}
        bodyStyle={{ padding: '32px' }}
      >
        <Row gutter={[24, 24]} align="middle" justify="space-between">
          <Col xs={24} md={14}>
            <Space size={16} align="center">
              <Avatar size={64} src={user?.avatar} style={{ border: '3px solid #1F7A45' }}>
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Title level={3} style={{ color: '#1A1814', margin: 0 }}>
                    As-salamu alaykum, {user?.name || 'Athlete'}!
                  </Title>
                  <CheckCircleFilled style={{ color: '#1F7A45', fontSize: '18px' }} />
                </div>
                <div style={{ color: '#5E584E', fontSize: '14px', marginTop: '4px' }}>
                  📍 {user?.city || 'Lahore'} • {user?.primarySport || 'Cricket'} ({user?.playingPosition || 'All-rounder'})
                </div>
                <div style={{ marginTop: '8px' }}>
                  <Tag color="#FFFFFF" style={{ color: '#1A1814', fontWeight: 700, padding: '2px 10px' }}>
                    Active View: {ROLE_LABELS[activeRole]?.label || activeRole}
                  </Tag>
                  {activeRole !== 'player' && (
                    <Button
                      type="link"
                      size="small"
                      onClick={() => navigate(`/organization/${activeRole}`)}
                      style={{ color: '#1F7A45', fontWeight: 600 }}
                    >
                      Open Dedicated Management Portal &rarr;
                    </Button>
                  )}
                </div>
              </div>
            </Space>
          </Col>

          {/* Quick Action Buttons */}
          <Col xs={24} md={10} style={{ textAlign: 'right' }}>
            <Space wrap>
              <Button
                type="primary"
                icon={<CalendarOutlined />}
                onClick={() => navigate('/matches')}
                style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45', color: '#FFFFFF', fontWeight: 600 }}
              >
                Organize Match
              </Button>
              <Button
                type="primary"
                icon={<TeamOutlined />}
                onClick={() => navigate('/teams')}
                style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45', color: '#FFFFFF', fontWeight: 600 }}
              >
                Create Team
              </Button>
              <Button
                ghost
                icon={<TrophyOutlined />}
                onClick={() => navigate('/tournaments')}
                style={{ color: '#1A1814', borderColor: '#1A1814', fontWeight: 600 }}
              >
                Join Tournament
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* KPI Stats Bar */}
      <Row gutter={[20, 20]} style={{ marginBottom: '32px' }}>
        <Col xs={12} sm={6}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Matches Played" value={user?.stats?.matchesPlayed || 48} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<CalendarOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Career Wins" value={user?.stats?.wins || 32} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<TrophyOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="Player of the Match" value={user?.stats?.potmAwards || 7} valueStyle={{ color: '#1A1814', fontWeight: 800 }} prefix={<FireOutlined />} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card style={{ borderRadius: '14px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '16px' }}>
            <Statistic title="MVP Rating Points" value={user?.stats?.mvpPoints || 340} valueStyle={{ color: '#1A1814', fontWeight: 800 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        {/* Left Column: My Upcoming Matches & My Teams */}
        <Col xs={24} lg={16}>
          {/* Upcoming Matches */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#1A1814' }}>
                My Upcoming Matches
              </Title>
              <Button type="link" onClick={() => navigate('/matches')}>View All &rarr;</Button>
            </div>

            <Row gutter={[16, 16]}>
              {myUpcomingMatches.map((m) => (
                <Col xs={24} sm={12} key={m.id}>
                  <MatchCard
                    match={m}
                    isUserJoined={true}
                    onViewDetails={() => navigate('/matches')}
                  />
                </Col>
              ))}
            </Row>
          </div>

          {/* My Teams & Clubs */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#1A1814' }}>
                My Teams & Clubs
              </Title>
              <Button type="link" onClick={() => navigate('/teams')}>Explore Teams &rarr;</Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myTeams.map((team) => (
                <Card
                  key={team.id}
                  style={{ borderRadius: '12px', border: '1px solid #E2D9C8' }}
                  bodyStyle={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Space size={14}>
                    <Avatar size={48} src={team.logo} style={{ backgroundColor: '#1F7A45' }}>
                      {team.name.charAt(0)}
                    </Avatar>
                    <div>
                      <Text strong style={{ fontSize: '15px', color: '#1A1814' }}>{team.name}</Text>
                      <div style={{ fontSize: '12px', color: '#1A1814' }}>
                        {team.sport} • {team.city} ({team.stats?.winRate} Win Rate)
                      </div>
                    </div>
                  </Space>
                  <Tag color="#1F7A45" style={{ fontWeight: 600 }}>Active Captain</Tag>
                </Card>
              ))}
            </div>
          </div>

          {/* Recommended Matches Near You */}
          <div>
            <Title level={4} style={{ margin: '0 0 16px 0', color: '#1A1814' }}>
              Recommended Matches Near You ({user?.city || 'Lahore'})
            </Title>
            <Row gutter={[16, 16]}>
              {recommendedMatches.map((m) => (
                <Col xs={24} sm={12} key={m.id}>
                  <MatchCard match={m} onViewDetails={() => navigate('/matches')} />
                </Col>
              ))}
            </Row>
          </div>
        </Col>

        {/* Right Column: Match Invitations & Notifications */}
        <Col xs={24} lg={8}>
          {/* Match Invitations */}
          <Card
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarOutlined style={{ color: '#1A1814' }} />
                <span>Match Invitations</span>
              </div>
            }
            style={{ borderRadius: '16px', border: '1px solid #E2D9C8', marginBottom: '24px' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '10px' }}>
                <Text strong style={{ color: '#1A1814', display: 'block' }}>
                  Karachi Beach Futsal 5v5
                </Text>
                <div style={{ fontSize: '12px', color: '#1A1814', marginTop: '2px' }}>
                  Invited by Babar Ali Khan • Oct 25, 6:00 PM
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <Button size="small" type="primary" style={{ backgroundColor: '#1F7A45' }}>Accept</Button>
                  <Button size="small">Decline</Button>
                </div>
              </div>

              <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '10px' }}>
                <Text strong style={{ color: '#1A1814', display: 'block' }}>
                  Islamabad Badminton Doubles Challenge
                </Text>
                <div style={{ fontSize: '12px', color: '#1A1814', marginTop: '2px' }}>
                  Invited by Zainab Fatima • Oct 26, 5:00 PM
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <Button size="small" type="primary" style={{ backgroundColor: '#1F7A45' }}>Accept</Button>
                  <Button size="small">Decline</Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Role View Portal Launcher */}
          <Card
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SwapOutlined style={{ color: '#1A1814' }} />
                <span>Organization Portals</span>
              </div>
            }
            style={{ borderRadius: '16px', border: '1px solid #E2D9C8' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Button block onClick={() => navigate('/organization/team_manager')} style={{ textAlign: 'left' }}>
                👥 Team Manager Portal
              </Button>
              <Button block onClick={() => navigate('/organization/tournament_organizer')} style={{ textAlign: 'left' }}>
                🏆 Tournament Organizer Portal
              </Button>
              <Button block onClick={() => navigate('/organization/facility_owner')} style={{ textAlign: 'left' }}>
                🏟️ Facility Owner Portal
              </Button>
              <Button block onClick={() => navigate('/organization/academy')} style={{ textAlign: 'left' }}>
                🏛️ Academy & Coach Portal
              </Button>
              <Button block onClick={() => navigate('/organization/business')} style={{ textAlign: 'left' }}>
                🛍️ Sports Merchant Portal
              </Button>
              <Button block danger onClick={() => navigate('/admin')} style={{ textAlign: 'left' }}>
                ⚙️ Platform Admin Panel
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UserDashboardPage;
