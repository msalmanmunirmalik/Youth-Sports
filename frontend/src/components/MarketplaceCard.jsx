import React from 'react';
import { Card, Tag, Button, Typography, Space } from 'antd';
import { PhoneOutlined, MessageOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

export const MarketplaceCard = ({ item, onInquire }) => {
  const isOpportunity = item.category === 'opportunities';
  const isService = item.category === 'services';

  return (
    <Card
      hoverable
      cover={
        <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
          <img
            alt={item.title}
            src={item.image}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
            <Tag
              color={isOpportunity ? '#1F7A45' : isService ? '#1F7A45' : '#1F7A45'}
              style={{ fontWeight: 600 }}
            >
              {item.categoryLabel?.toUpperCase()}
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
              fontSize: '13px',
              fontWeight: 700,
              backdropFilter: 'blur(4px)'
            }}
          >
            {item.price > 0 ? `PKR ${item.price.toLocaleString()}` : 'FREE / TRIAL'}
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
      <div style={{ fontSize: '12px', color: '#1A1814', marginBottom: '4px' }}>
        {item.subcategory} • <EnvironmentOutlined /> {item.city}
      </div>

      <Title level={5} ellipsis style={{ margin: '0 0 8px 0', color: '#1A1814' }}>
        {item.title}
      </Title>

      <p
        style={{
          fontSize: '13px',
          color: '#1A1814',
          lineHeight: '1.4',
          height: '36px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebKitLineClamp: 2,
          WebKitBoxOrient: 'vertical',
          marginBottom: '16px'
        }}
      >
        {item.description}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #FFFFFF', paddingTop: '12px' }}>
        <div>
          <div style={{ fontSize: '11px', color: '#1A1814' }}>SELLER / ORGANIZER</div>
          <Text ellipsis strong style={{ maxWidth: '140px', display: 'block', fontSize: '13px', color: '#1A1814' }}>
            {item.sellerName}
          </Text>
        </div>
        <Button
          type="primary"
          icon={<MessageOutlined />}
          onClick={() => onInquire && onInquire(item)}
        >
          {isOpportunity ? 'Apply / Trials' : 'Inquire'}
        </Button>
      </div>
    </Card>
  );
};

export default MarketplaceCard;
