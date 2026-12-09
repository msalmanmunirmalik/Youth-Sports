import React from 'react';
import { Card, Avatar, Tag, Button, Typography, Space } from 'antd';
import {
  CheckCircleFilled,
  EnvironmentOutlined,
  TeamOutlined,
  TrophyOutlined
} from '@ant-design/icons';

const { Text, Title } = Typography;

export const TeamCard = ({ team, onViewProfile }) => {
  return (
    <Card
      hoverable
      style={{
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid #E2D9C8',
        transition: 'all 0.25s ease'
      }}
      bodyStyle={{ padding: '20px' }}
    >
      <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
        <Avatar
          size={56}
          src={team.logo}
          style={{
            border: '2px solid #1F7A45',
            backgroundColor: '#1F7A45',
            flexShrink: 0
          }}
        >
          {team.name.charAt(0)}
        </Avatar>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Title level={5} ellipsis style={{ margin: 0, color: '#1A1814' }}>
              {team.name}
            </Title>
            {team.isVerified && (
              <CheckCircleFilled style={{ color: '#1A1814', fontSize: '15px' }} />
            )}
          </div>
          <div style={{ fontSize: '12px', color: '#1A1814', marginTop: '2px' }}>
            <EnvironmentOutlined style={{ marginRight: 4 }} /> {team.city} • {team.sport}
          </div>
        </div>
      </div>

      <p
        style={{
          fontSize: '13px',
          color: '#1A1814',
          marginTop: '14px',
          marginBottom: '14px',
          lineHeight: '1.4',
          height: '36px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebKitLineClamp: 2,
          WebKitBoxOrient: 'vertical'
        }}
      >
        {team.description}
      </p>

      {/* Stats Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          background: '#FFFFFF',
          borderRadius: '8px',
          padding: '10px 8px',
          textAlign: 'center',
          marginBottom: '14px'
        }}
      >
        <div>
          <div style={{ fontSize: '11px', color: '#1A1814' }}>PLAYED</div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#1A1814' }}>
            {team.stats?.matchesPlayed || 0}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '11px', color: '#1A1814' }}>WON</div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#1A1814' }}>
            {team.stats?.matchesWon || 0}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '11px', color: '#1A1814' }}>WIN RATE</div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#1A1814' }}>
            {team.stats?.winRate || '0%'}
          </div>
        </div>
      </div>

      {/* Recruitment Status & Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Tag
          color={
            team.recruitmentStatus === 'open'
              ? 'success'
              : team.recruitmentStatus === 'by_trial'
              ? 'warning'
              : 'default'
          }
        >
          {team.recruitmentStatus === 'open'
            ? 'Open for Players'
            : team.recruitmentStatus === 'by_trial'
            ? 'Trials Only'
            : 'Roster Full'}
        </Tag>
        <Button size="middle" type="primary" ghost onClick={() => onViewProfile && onViewProfile(team)}>
          Team Profile
        </Button>
      </div>
    </Card>
  );
};

export default TeamCard;
