import React from 'react';
import { Card, Tag, Button, Progress, Space, Typography } from 'antd';
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  TrophyOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { useLocale } from '../context/LocaleContext';

const { Text, Title } = Typography;

export const MatchCard = ({ match, onJoin, onViewDetails, isUserJoined }) => {
  const { t } = useLocale();
  const confirmed = match.confirmedPlayers || 1;
  const required = match.requiredPlayers || 14;
  const percent = Math.min(100, Math.round((confirmed / required) * 100));
  const isFull = confirmed >= required;

  return (
    <Card
      hoverable
      style={{
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid #E2D9C8',
        transition: 'all 0.25s ease',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}
      bodyStyle={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }}
    >
      {/* Top Meta Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <Space>
          <Tag color="#1F7A45" style={{ fontWeight: 600, borderRadius: '6px' }}>
            {match.sport}
          </Tag>
          <Tag color="#1F7A45" style={{ fontWeight: 600, borderRadius: '6px' }}>
            {match.matchFormat}
          </Tag>
        </Space>
        <Tag color={match.status === 'completed' ? 'default' : match.status === 'live' ? 'error' : 'processing'}>
          {match.status?.toUpperCase()}
        </Tag>
      </div>

      {/* Match Title */}
      <Title level={5} style={{ margin: '0 0 10px 0', color: '#1A1814', lineHeight: 1.3 }}>
        {match.title}
      </Title>

      {/* Match Details List */}
      <div style={{ fontSize: '13px', color: '#1A1814', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <EnvironmentOutlined style={{ color: '#1A1814' }} />
          <Text ellipsis style={{ maxWidth: '280px', color: '#1A1814' }}>
            {match.venue}, {match.city}
          </Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CalendarOutlined style={{ color: '#1A1814' }} />
          <Text style={{ color: '#1A1814' }}>{match.startTime}</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrophyOutlined style={{ color: '#1A1814' }} />
          <Text style={{ color: '#1A1814', textTransform: 'capitalize' }}>
            Skill: {match.skillLevel}
          </Text>
        </div>
      </div>

      {/* Roster Progress */}
      <div style={{ marginTop: 'auto', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
          <span style={{ color: '#1A1814' }}>
            <TeamOutlined style={{ marginRight: 4 }} /> Roster Slots
          </span>
          <Text strong style={{ color: isFull ? '#1F7A45' : '#1F7A45' }}>
            {confirmed} / {required} Players {isFull ? '(FULL)' : ''}
          </Text>
        </div>
        <Progress
          percent={percent}
          size="small"
          status={isFull ? 'exception' : 'active'}
          strokeColor={isFull ? '#1F7A45' : '#1F7A45'}
        />
      </div>

      {/* Price & Action Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #FFFFFF',
          paddingTop: '14px'
        }}
      >
        <div>
          <div style={{ fontSize: '11px', color: '#1A1814', textTransform: 'uppercase' }}>Entry Fee</div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#1A1814' }}>
            {match.feePerPlayer > 0 ? `PKR ${match.feePerPlayer}` : 'FREE'}
          </div>
        </div>

        <Space>
          <Button size="middle" onClick={() => onViewDetails && onViewDetails(match)}>
            Details
          </Button>
          {match.status === 'upcoming' && (
            <Button
              type="primary"
              size="middle"
              disabled={isFull && !isUserJoined}
              onClick={() => onJoin && onJoin(match)}
              icon={isUserJoined ? <CheckCircleOutlined /> : null}
              style={{
                backgroundColor: isUserJoined ? '#1F7A45' : undefined
              }}
            >
              {isUserJoined ? 'Joined' : isFull ? 'Full' : t('joinMatchBtn')}
            </Button>
          )}
        </Space>
      </div>
    </Card>
  );
};

export default MatchCard;
