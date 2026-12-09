import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Row,
  Col,
  Card,
  Avatar,
  Typography,
  Tag,
  Button,
  Statistic,
  Form,
  Input,
  Select,
  Switch,
  message
} from 'antd';
import {
  CheckCircleFilled,
  EnvironmentOutlined,
  ShareAltOutlined,
  EditOutlined
} from '@ant-design/icons';
import { useAuth, ROLE_LABELS } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const SPORTS = [
  'Cricket',
  'Football / Futsal',
  'Badminton',
  'Tennis / Padel',
  'Basketball',
  'Squash',
  'Table Tennis',
  'Volleyball'
];

const PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Federal',
  'Gilgit-Baltistan',
  'Azad Kashmir'
];

const LEVELS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'semi-pro', label: 'Semi-pro' }
];

const ROLE_SECTIONS = {
  player: {
    title: 'Playing profile',
    intro: 'Your sport, your place on the field, and when you can play.',
    fields: [
      { name: 'primarySport', label: 'Sport', type: 'select', options: SPORTS },
      { name: 'skillLevel', label: 'Level', type: 'select', options: LEVELS },
      { name: 'playingPosition', label: 'Position' },
      { name: 'battingStyle', label: 'Batting style' },
      { name: 'bowlingStyle', label: 'Bowling style' },
      { name: 'preferredDays', label: 'When you can play' },
      { name: 'isAvailable', label: 'Open for matches', type: 'switch' },
      { name: 'achievements', label: 'Sporting record', type: 'textarea' },
      { name: 'institution', label: 'Institution' },
      { name: 'fieldOfStudy', label: 'Field of study' },
      {
        name: 'studyStage',
        label: 'Where you are in your study',
        type: 'select',
        options: ['In school', 'In college', 'In university', 'Graduated', 'Independent study']
      },
      { name: 'experience', label: 'Experience', type: 'textarea' },
      {
        name: 'seeking',
        label: 'Looking for',
        type: 'select',
        options: ['A scholarship', 'A university place', 'A sponsorship', 'A brand collaboration', 'A trial']
      }
    ]
  },
  advisor: {
    title: 'Advisor desk',
    intro: 'The guidance you give, and the fee for reading an athlete file.',
    fields: [
      {
        name: 'desk',
        label: 'Desk',
        type: 'select',
        options: ['Scholarship guidance', 'University partnerships', 'Sponsorships', 'Athlete management']
      },
      { name: 'organizationName', label: 'Practice or organisation' },
      { name: 'assessmentFee', label: 'Assessment fee (PKR)' },
      { name: 'deskNote', label: 'How you help', type: 'textarea' }
    ]
  },
  partner: {
    title: 'Partner profile',
    intro: 'The places you can offer athletes through the portal.',
    fields: [
      { name: 'organizationName', label: 'Organisation' },
      {
        name: 'partnerKind',
        label: 'Kind of partner',
        type: 'select',
        options: ['University', 'Sports body', 'Sponsor']
      },
      { name: 'primarySport', label: 'Sport', type: 'select', options: SPORTS },
      { name: 'offerNote', label: 'What you can offer', type: 'textarea' }
    ]
  },
  team_manager: {
    title: 'Team profile',
    intro: 'The side you captain, and who you still need on the ground.',
    fields: [
      { name: 'teamName', label: 'Team name' },
      { name: 'primarySport', label: 'Sport', type: 'select', options: SPORTS },
      { name: 'homeGround', label: 'Home ground' },
      { name: 'recruitmentStatus', label: 'Recruitment', type: 'select', options: ['Open', 'Closed'] },
      { name: 'lookingFor', label: 'Looking for', type: 'textarea' }
    ]
  },
  tournament_organizer: {
    title: 'Organizer profile',
    intro: 'The competitions you host and how teams reach you.',
    fields: [
      { name: 'organizationName', label: 'Organization' },
      { name: 'primarySport', label: 'Main sport', type: 'select', options: SPORTS },
      { name: 'eventsHosted', label: 'Events you run' },
      { name: 'fixtureContact', label: 'Contact for fixtures' },
      { name: 'nextEvent', label: 'Next event', type: 'textarea' }
    ]
  },
  coach: {
    title: 'Coaching profile',
    intro: 'What you teach, and when players can train with you.',
    fields: [
      { name: 'coachingSport', label: 'Sport', type: 'select', options: SPORTS },
      { name: 'certifications', label: 'Certifications' },
      { name: 'trainingFocus', label: 'Training focus' },
      { name: 'sessionNote', label: 'Sessions', type: 'textarea' },
      { name: 'preferredDays', label: 'Training times' }
    ]
  },
  academy: {
    title: 'Academy profile',
    intro: 'Your school of sport and the programs players can join.',
    fields: [
      { name: 'academyName', label: 'Academy name' },
      { name: 'primarySport', label: 'Main sport', type: 'select', options: SPORTS },
      { name: 'programs', label: 'Programs', type: 'textarea' },
      { name: 'branches', label: 'Branches' },
      { name: 'enrollment', label: 'Enrollment', type: 'select', options: ['Open', 'Waitlist', 'Closed'] }
    ]
  },
  facility_owner: {
    title: 'Ground profile',
    intro: 'The pitches and courts you open, and how people book them.',
    fields: [
      { name: 'facilityName', label: 'Ground or facility' },
      { name: 'sportsOffered', label: 'Sports on site' },
      { name: 'groundsCount', label: 'Number of grounds' },
      { name: 'hourlyRate', label: 'Hourly rate (PKR)' },
      { name: 'bookingPhone', label: 'Booking phone' }
    ]
  },
  content_creator: {
    title: 'Channel profile',
    intro: 'What you cover from the grounds, and where people watch.',
    fields: [
      { name: 'channelName', label: 'Channel name' },
      { name: 'primarySport', label: 'Main sport', type: 'select', options: SPORTS },
      { name: 'platforms', label: 'Where you publish' },
      { name: 'contentFocus', label: 'What you cover', type: 'textarea' }
    ]
  },
  business: {
    title: 'Business profile',
    intro: 'The shop or service you offer to players and clubs.',
    fields: [
      { name: 'businessName', label: 'Business name' },
      { name: 'category', label: 'What you sell', type: 'select', options: ['Gear', 'Kits', 'Repair', 'Nutrition', 'Other'] },
      { name: 'cityServed', label: 'Cities you serve' },
      { name: 'shopDescription', label: 'About the business', type: 'textarea' }
    ]
  },
  admin: {
    title: 'Staff profile',
    intro: 'How you appear on the portal. Site settings stay in the admin panel.',
    fields: [
      { name: 'department', label: 'Desk' },
      { name: 'responsibilities', label: 'What you look after', type: 'textarea' }
    ]
  }
};

const optionLabel = (field, value) => {
  if (value === undefined || value === null || value === '') return null;
  if (field.type === 'switch') return value ? 'Yes' : 'No';
  const match = (field.options || []).find((option) => (option.value || option) === value);
  if (match && match.label) return match.label;
  return String(value);
};

const readRoleProfile = (user, role) => {
  const stored = user?.roleProfiles?.[role] || {};
  if (role !== 'player') return stored;
  return {
    primarySport: user?.primarySport,
    skillLevel: user?.skillLevel,
    playingPosition: user?.playingPosition,
    battingStyle: user?.battingStyle,
    bowlingStyle: user?.bowlingStyle,
    preferredDays: user?.preferredDays,
    isAvailable: user?.isAvailable ?? true,
    achievements: user?.achievements,
    institution: user?.institution,
    fieldOfStudy: user?.fieldOfStudy,
    studyStage: user?.studyStage,
    experience: user?.experience,
    seeking: user?.seeking,
    ...stored
  };
};

export const ProfilePage = () => {
  const { user, activeRole, updateProfile } = useAuth();
  const location = useLocation();
  const [form] = Form.useForm();
  const section = ROLE_SECTIONS[activeRole] || ROLE_SECTIONS.player;
  const roleProfile = readRoleProfile(user, activeRole);
  const roleLabel = ROLE_LABELS[activeRole]?.label || 'Member';
  const formSeed = JSON.stringify({
    id: user?.id,
    activeRole,
    name: user?.name,
    phone: user?.phone,
    city: user?.city,
    province: user?.province,
    bio: user?.bio,
    roleProfile
  });

  useEffect(() => {
    if (!user) return;
    form.setFieldsValue({
      name: user.name,
      phone: user.phone,
      city: user.city,
      province: user.province,
      bio: user.bio,
      ...readRoleProfile(user, activeRole)
    });
  }, [form, formSeed, user, activeRole]);

  useEffect(() => {
    if (location.hash === '#edit') {
      document.getElementById('edit-profile')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.hash]);

  const handleShareProfile = () => {
    navigator.clipboard?.writeText(window.location.origin + '/profile');
    message.success('Profile link copied.');
  };

  const onFinish = (values) => {
    const roleFields = {};
    section.fields.forEach((field) => {
      roleFields[field.name] = values[field.name];
    });
    updateProfile(
      {
        name: values.name,
        phone: values.phone,
        city: values.city,
        province: values.province,
        bio: values.bio
      },
      roleFields
    );
  };

  if (!user) {
    return (
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '64px 20px' }}>
        <Title level={2} style={{ color: '#1A1814' }}>My Profile</Title>
        <Text style={{ color: '#5E584E' }}>Sign in to see and edit your profile.</Text>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px 72px' }}>
      <Card
        style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #E2D9C8', marginBottom: 28 }}
        styles={{ body: { padding: 0 } }}
      >
        <div style={{ height: 220, position: 'relative' }}>
          <img
            src={user.cover || 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&h=400&fit=crop'}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', top: 16, right: 16 }}>
            <Button icon={<ShareAltOutlined />} onClick={handleShareProfile} ghost style={{ color: '#fff', borderColor: '#fff' }}>
              Share Profile
            </Button>
          </div>
        </div>
        <div style={{ padding: '0 32px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', marginTop: -56 }}>
              <Avatar size={112} src={user.avatar} style={{ border: '4px solid #FFFCF8', backgroundColor: '#1F7A45' }}>
                {user.name?.charAt(0)}
              </Avatar>
              <div style={{ paddingBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <Title level={3} style={{ margin: 0, color: '#1A1814' }}>{user.name}</Title>
                  {user.isVerified && <CheckCircleFilled style={{ color: '#1F7A45', fontSize: 18 }} />}
                </div>
                <div style={{ marginTop: 6 }}>
                  <Tag style={{ fontWeight: 700, color: '#145C32', background: '#E8F3EC', borderColor: '#E8F3EC' }}>{roleLabel}</Tag>
                </div>
                <div style={{ color: '#5E584E', fontSize: 15, marginTop: 6 }}>
                  <EnvironmentOutlined style={{ marginRight: 4 }} />
                  {user.city || 'City not added'}{user.province ? `, ${user.province}` : ''}
                </div>
              </div>
            </div>
            <Button
              icon={<EditOutlined />}
              onClick={() => document.getElementById('edit-profile')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              style={{ color: '#145C32', borderColor: '#1F7A45', fontWeight: 700 }}
            >
              Edit Profile
            </Button>
          </div>
          <Paragraph style={{ marginTop: 20, fontSize: 16, color: '#1A1814', lineHeight: 1.6, maxWidth: 760 }}>
            {user.bio || 'Add a short note about yourself in the edit section.'}
          </Paragraph>
        </div>
      </Card>

      <Card style={{ borderRadius: 16, border: '1px solid #E2D9C8', marginBottom: 28 }} styles={{ body: { padding: 28 } }}>
        <Text style={{ color: '#145C32', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: 13 }}>
          Profile
        </Text>
        <Title level={3} style={{ margin: '6px 0 8px', color: '#1A1814' }}>{section.title}</Title>
        <Paragraph style={{ color: '#5E584E', marginBottom: 20 }}>{section.intro}</Paragraph>
        <Row gutter={[16, 16]}>
          {section.fields.map((field) => {
            const shown = optionLabel(field, roleProfile[field.name]);
            return (
              <Col xs={24} sm={12} key={field.name}>
                <div style={{ background: '#F4F0E6', borderRadius: 12, padding: '14px 16px', height: '100%' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#5E584E' }}>
                    {field.label}
                  </div>
                  <div style={{ marginTop: 4, color: '#1A1814', fontSize: 16, fontWeight: 600 }}>
                    {shown || 'Not added yet'}
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
        {activeRole === 'player' && (
          <div style={{ marginTop: 20 }}>
            <Link to="/pathways" style={{ color: '#145C32', fontWeight: 700 }}>
              See pathways read against this file
            </Link>
          </div>
        )}
        {activeRole === 'player' && (
          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            {[
              ['Matches', user.stats?.matchesPlayed || 0],
              ['Wins', user.stats?.wins || 0],
              ['Runs', user.stats?.runs || 0],
              ['Wickets', user.stats?.wickets || 0]
            ].map(([label, value]) => (
              <Col xs={12} sm={6} key={label}>
                <Card style={{ borderRadius: 12, border: '1px solid #E2D9C8', textAlign: 'center' }} styles={{ body: { padding: 16 } }}>
                  <Statistic title={label} value={value} valueStyle={{ color: '#1A1814', fontWeight: 700 }} />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Card>

      <Card id="edit-profile" style={{ borderRadius: 16, border: '1px solid #E2D9C8', scrollMarginTop: 96 }} styles={{ body: { padding: 28 } }}>
        <Text style={{ color: '#145C32', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: 13 }}>
          Edit
        </Text>
        <Title level={3} style={{ margin: '6px 0 8px', color: '#1A1814' }}>Edit your {roleLabel.toLowerCase()} profile</Title>
        <Paragraph style={{ color: '#5E584E' }}>
          These details are saved for the role you are using now. Switch role to edit another one.
        </Paragraph>
        <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false} style={{ marginTop: 8 }}>
          <Title level={5} style={{ color: '#1A1814' }}>Account</Title>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Add your name' }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Email">
                <Input value={user.email} disabled />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="phone" label="Phone">
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="city" label="City">
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="province" label="Province">
                <Select options={PROVINCES.map((province) => ({ value: province, label: province }))} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="bio" label="About you">
                <TextArea rows={3} />
              </Form.Item>
            </Col>
          </Row>

          <Title level={5} style={{ color: '#1A1814', marginTop: 8 }}>{section.title}</Title>
          <Row gutter={16}>
            {section.fields.map((field) => (
              <Col xs={24} md={field.type === 'textarea' ? 24 : 12} key={field.name}>
                <Form.Item name={field.name} label={field.label} valuePropName={field.type === 'switch' ? 'checked' : 'value'}>
                  {field.type === 'textarea' ? (
                    <TextArea rows={3} />
                  ) : field.type === 'select' ? (
                    <Select
                      options={(field.options || []).map((option) =>
                        typeof option === 'string' ? { value: option, label: option } : option
                      )}
                    />
                  ) : field.type === 'switch' ? (
                    <Switch />
                  ) : (
                    <Input />
                  )}
                </Form.Item>
              </Col>
            ))}
          </Row>
          <Button type="primary" htmlType="submit" style={{ background: '#1F7A45', borderColor: '#1F7A45', fontWeight: 700 }}>
            Save profile
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default ProfilePage;
