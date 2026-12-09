import React from 'react';
import { Card, Tag, Button, Rate, Typography, Space } from 'antd';
import { EnvironmentOutlined, PhoneOutlined, ClockCircleOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

export const FacilityCard = ({ facility, onBook, onViewMap }) => {
  return (
    <Card
      hoverable
      cover={
        <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
          <img
            alt={facility.name}
            src={facility.image}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
            <Tag color="#1F7A45" style={{ fontWeight: 600 }}>
              {facility.typeLabel}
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
            PKR {facility.hourlyRate} / hr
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <Title level={5} ellipsis style={{ margin: 0, color: '#1A1814' }}>
          {facility.name}
        </Title>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
        <Rate disabled allowHalf defaultValue={facility.rating} style={{ fontSize: '13px', color: '#1A1814' }} />
        <Text strong style={{ fontSize: '13px', color: '#1A1814' }}>
          {facility.rating}
        </Text>
        <Text style={{ fontSize: '12px', color: '#1A1814' }}>({facility.reviewsCount} reviews)</Text>
      </div>

      <div style={{ fontSize: '13px', color: '#1A1814', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
        <div>
          <EnvironmentOutlined style={{ color: '#1A1814', marginRight: 6 }} />
          <Text ellipsis style={{ color: '#1A1814' }}>{facility.address}</Text>
        </div>
        <div>
          <ClockCircleOutlined style={{ color: '#1A1814', marginRight: 6 }} />
          <Text style={{ color: '#1A1814' }}>{facility.openingHours}</Text>
        </div>
      </div>

      {/* Amenities tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '16px' }}>
        {facility.amenities?.slice(0, 3).map((amenity, idx) => (
          <Tag key={idx} style={{ margin: 0, fontSize: '11px', background: '#FFFFFF', border: 'none' }}>
            {amenity}
          </Tag>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #FFFFFF', paddingTop: '12px' }}>
        <Button size="middle" onClick={() => onViewMap && onViewMap(facility)}>
          📍 View Map
        </Button>
        <Button type="primary" size="middle" onClick={() => onBook && onBook(facility)}>
          Book Ground
        </Button>
      </div>
    </Card>
  );
};

export default FacilityCard;
