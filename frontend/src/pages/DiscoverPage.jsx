import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Row,
  Col,
  Card,
  Input,
  Select,
  Typography,
  Tag,
  Button,
  Tabs,
  Space
} from 'antd';
import {
  SearchOutlined,
  CompassOutlined,
  TrophyOutlined,
  TeamOutlined,
  EnvironmentOutlined,
  ShopOutlined
} from '@ant-design/icons';
import {
  MOCK_MATCHES,
  MOCK_TOURNAMENTS,
  MOCK_TEAMS,
  MOCK_FACILITIES,
  MOCK_MARKETPLACE,
  MOCK_CITIES,
  MOCK_SPORTS
} from '../api/mockData';
import { MatchCard } from '../components/MatchCard';
import { TournamentCard } from '../components/TournamentCard';
import { TeamCard } from '../components/TeamCard';
import { FacilityCard } from '../components/FacilityCard';
import { MarketplaceCard } from '../components/MarketplaceCard';

const { Title, Text } = Typography;
const { Option } = Select;

export const DiscoverPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedSport, setSelectedSport] = useState('All Sports');

  // Filter lists
  const filteredMatches = MOCK_MATCHES.filter(
    (m) =>
      (selectedCity === 'All Cities' || m.city === selectedCity) &&
      (selectedSport === 'All Sports' || m.sport === selectedSport) &&
      (!searchTerm || m.title.toLowerCase().includes(searchTerm.toLowerCase()) || m.venue.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredTournaments = MOCK_TOURNAMENTS.filter(
    (t) =>
      (selectedCity === 'All Cities' || t.city === selectedCity) &&
      (selectedSport === 'All Sports' || t.sport === selectedSport) &&
      (!searchTerm || t.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredTeams = MOCK_TEAMS.filter(
    (tm) =>
      (selectedCity === 'All Cities' || tm.city === selectedCity) &&
      (selectedSport === 'All Sports' || tm.sport === selectedSport) &&
      (!searchTerm || tm.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredFacilities = MOCK_FACILITIES.filter(
    (f) =>
      (selectedCity === 'All Cities' || f.city === selectedCity) &&
      (!searchTerm || f.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{ color: '#145C32', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Grounds, matches, and clubs
        </div>
        <Title level={2} style={{ margin: '4px 0 10px 0', color: '#1A1814' }}>
          Discover Pakistan Sports
        </Title>
        <Text type="secondary" style={{ fontSize: '15px' }}>
          Find matches, tournaments, clubs, grounds, and gear across every city.
        </Text>
      </div>

      {/* Universal Search Bar */}
      <Card style={{ borderRadius: '16px', border: '1px solid #E2D9C8', marginBottom: '32px' }} bodyStyle={{ padding: '24px' }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Input
              size="large"
              prefix={<SearchOutlined style={{ color: '#1A1814' }} />}
              placeholder="Search anything: 'Tape-ball night match', 'Model Town ground', 'Fast bowler trials'..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} md={6}>
            <Select size="large" style={{ width: '100%' }} value={selectedCity} onChange={setSelectedCity}>
              {MOCK_CITIES.map((c) => (
                <Option key={c} value={c}>{c}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} md={6}>
            <Select size="large" style={{ width: '100%' }} value={selectedSport} onChange={setSelectedSport}>
              <Option value="All Sports">All Sports</Option>
              {MOCK_SPORTS.map((s) => (
                <Option key={s.id} value={s.name}>{s.name}</Option>
              ))}
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Tabs of Discovered Assets */}
      <Tabs
        defaultActiveKey="matches"
        items={[
          {
            key: 'matches',
            label: `Matches (${filteredMatches.length})`,
            children: (
              <Row gutter={[20, 20]}>
                {filteredMatches.map((m) => (
                  <Col xs={24} md={12} lg={8} key={m.id}>
                    <MatchCard match={m} onViewDetails={() => navigate('/matches')} />
                  </Col>
                ))}
              </Row>
            )
          },
          {
            key: 'tournaments',
            label: `Tournaments (${filteredTournaments.length})`,
            children: (
              <Row gutter={[20, 20]}>
                {filteredTournaments.map((t) => (
                  <Col xs={24} md={12} lg={8} key={t.id}>
                    <TournamentCard tournament={t} onViewDetails={() => navigate('/tournaments')} />
                  </Col>
                ))}
              </Row>
            )
          },
          {
            key: 'teams',
            label: `Teams (${filteredTeams.length})`,
            children: (
              <Row gutter={[20, 20]}>
                {filteredTeams.map((team) => (
                  <Col xs={24} md={12} lg={8} key={team.id}>
                    <TeamCard team={team} onViewProfile={() => navigate('/teams')} />
                  </Col>
                ))}
              </Row>
            )
          },
          {
            key: 'facilities',
            label: `Grounds & Turfs (${filteredFacilities.length})`,
            children: (
              <Row gutter={[20, 20]}>
                {filteredFacilities.map((f) => (
                  <Col xs={24} md={12} lg={8} key={f.id}>
                    <FacilityCard facility={f} onBook={() => navigate('/facilities')} />
                  </Col>
                ))}
              </Row>
            )
          }
        ]}
      />
    </div>
  );
};

export default DiscoverPage;
