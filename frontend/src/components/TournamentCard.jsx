import React from 'react';
import { Card, Tag, Button, Typography, Space } from 'antd';
import {
  TrophyOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  DollarCircleOutlined
} from '@ant-design/icons';

const { Text, Title } = Typography;

export const TournamentCard = ({ tournament, onViewDetails }) => {
  return (
    <Card
      hoverable
      cover={
        <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
          <img
            alt={tournament.title}
            src={tournament.banner}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              display: 'flex',
              gap: '6px'
            }}
          >
            <Tag color="#1F7A45" style={{ fontWeight: 600 }}>
              {tournament.sport}
            </Tag>
            <Tag color="#1F7A45" style={{ fontWeight: 600 }}>
              {tournament.format?.replace('_', ' ').toUpperCase()}
            </Tag>
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              right: '12px',
              background: 'rgba(20, 92, 50, 0.85)',
              padding: '4px 10px',
              borderRadius: '6px',
              color: '#1A1814',
              fontSize: '12px',
              fontWeight: 700,
              backdropFilter: 'blur(4px)'
            }}
          >
            PRIZE: PKR {tournament.prizePool?.toLocaleString()}
          </div>
        </div>
      }
      style={{
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid #E2D9C8',
        transition: 'all 0.25s ease'
      }}
      bodyStyle={{ padding: '18px' }}
    >
      <Title level={5} ellipsis style={{ margin: '0 0 10px 0', color: '#1A1814' }}>
        {tournament.title}
      </Title>

      <div style={{ fontSize: '13px', color: '#1A1814', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
        <div>
          <EnvironmentOutlined style={{ color: '#1A1814', marginRight: 6 }} />
          <Text ellipsis style={{ color: '#1A1814' }}>{tournament.venue}, {tournament.city}</Text>
        </div>
        <div>
          <CalendarOutlined style={{ color: '#1A1814', marginRight: 6 }} />
          <Text style={{ color: '#1A1814' }}>
            {tournament.startDate} to {tournament.endDate}
          </Text>
        </div>
        <div>
          <TeamOutlined style={{ color: '#1A1814', marginRight: 6 }} />
          <Text style={{ color: '#1A1814' }}>
            {tournament.registeredTeamsCount} / {tournament.maxTeams} Teams Registered
          </Text>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #FFFFFF', paddingTop: '12px' }}>
        <div>
          <div style={{ fontSize: '11px', color: '#1A1814' }}>ENTRY FEE</div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#1A1814' }}>
            PKR {tournament.entryFee?.toLocaleString()}
          </div>
        </div>
        <Button type="primary" onClick={() => onViewDetails && onViewDetails(tournament)}>
          View Tournament
        </Button>
      </div>
    </Card>
  );
};

export default TournamentCard;
