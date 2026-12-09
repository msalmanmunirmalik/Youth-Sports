import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Row, Col, Tag } from 'antd';
import { HeartFilled } from '@ant-design/icons';

const { Title } = Typography;

export const Footer = () => {
  const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Sialkot', 'Quetta'];
  const sports = ['Cricket', 'Football / Futsal', 'Badminton', 'Tennis / Padel', 'Basketball', 'Squash', 'Table Tennis'];

  const linkStyle = { color: '#D9D2C5', textDecoration: 'none', fontSize: '15px' };

  return (
    <footer style={{ backgroundColor: '#1A1814', color: '#F4F0E6', paddingTop: '64px', paddingBottom: '28px' }}>
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 20px' }}>
        <Row gutter={[40, 32]}>
          <Col xs={24} md={8}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#1F7A45',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Fraunces, Georgia, serif',
                  fontWeight: 680,
                  fontSize: '14px',
                  color: '#FFFFFF'
                }}
              >
                PSP
              </div>
              <span style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '20px', fontWeight: 680, color: '#FFFCF8', letterSpacing: '-0.03em' }}>
                Pakistan Sports Portal
              </span>
            </div>
            <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#D9D2C5', maxWidth: '340px' }}>
              Health is wealth. Find a ground, a team, and a game this week — and get back to playing.
            </p>
            <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Health is wealth', 'Open grounds', 'Clubs', 'Play'].map((label) => (
                <Tag key={label} style={{ color: '#F4F0E6', fontWeight: 650, background: 'transparent', borderColor: 'rgba(244, 240, 230, 0.28)' }}>
                  {label}
                </Tag>
              ))}
            </div>
          </Col>

          <Col xs={12} sm={6} md={4}>
            <Title level={5} style={{ color: '#FFFCF8', marginBottom: '16px' }}>
              Platform
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/matches" style={linkStyle}>Find Matches</Link>
              <Link to="/tournaments" style={linkStyle}>Tournaments</Link>
              <Link to="/teams" style={linkStyle}>Teams & Clubs</Link>
              <Link to="/watch" style={linkStyle}>Live Streaming</Link>
              <Link to="/facilities" style={linkStyle}>Ground Booking</Link>
              <Link to="/pathways" style={linkStyle}>Pathways</Link>
              <Link to="/marketplace" style={linkStyle}>Marketplace</Link>
            </div>
          </Col>

          <Col xs={12} sm={6} md={4}>
            <Title level={5} style={{ color: '#FFFCF8', marginBottom: '16px' }}>
              Sports
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {sports.map((sport) => (
                <Link key={sport} to={`/matches?sport=${encodeURIComponent(sport)}`} style={linkStyle}>
                  {sport}
                </Link>
              ))}
            </div>
          </Col>

          <Col xs={24} sm={12} md={8}>
            <Title level={5} style={{ color: '#FFFCF8', marginBottom: '16px' }}>
              Grounds across Pakistan
            </Title>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {cities.map((city) => (
                <Link key={city} to={`/matches?city=${city}`} style={{ textDecoration: 'none' }}>
                  <Tag
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(244, 240, 230, 0.22)',
                      color: '#F4F0E6',
                      padding: '4px 10px',
                      borderRadius: '6px'
                    }}
                  >
                    {city}
                  </Tag>
                </Link>
              ))}
            </div>
            <div style={{ marginTop: '20px', padding: '14px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(244, 240, 230, 0.12)', borderRadius: '12px' }}>
              <div style={{ fontSize: '12px', color: '#E39B12', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                The point of the portal
              </div>
              <div style={{ fontSize: '14px', color: '#D9D2C5', marginTop: '6px', lineHeight: 1.5 }}>
                From neighbourhood tape-ball to evening badminton. More people, on more grounds, every week.
              </div>
            </div>
          </Col>
        </Row>

        <div
          style={{
            marginTop: '48px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(244, 240, 230, 0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            fontSize: '14px',
            color: '#A89F90'
          }}
        >
          <div>&copy; {new Date().getFullYear()} Pakistan Sports Portal. All rights reserved.</div>
          <div>
            Made with <HeartFilled style={{ color: '#1F7A45', margin: '0 4px' }} /> for players, families, and clubs.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
