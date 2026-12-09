import React, { useState } from 'react';
import {
  Modal,
  Tabs,
  Form,
  Input,
  Button,
  Select,
  Typography,
  Checkbox,
  Row,
  Col,
  Tag,
  Alert
} from 'antd';
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  TrophyOutlined,
  EnvironmentOutlined
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { MOCK_CITIES, MOCK_SPORTS } from '../api/mockData';

const { Text, Title } = Typography;
const { Option } = Select;

export const AuthModal = ({ open, onClose, defaultTab = 'login' }) => {
  const { login, register } = useAuth();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [loading, setLoading] = useState(false);
  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();

  const handleLoginSubmit = async (values) => {
    setLoading(true);
    const success = await login(values.email, values.password);
    setLoading(false);
    if (success) {
      onClose();
    }
  };

  const handleRegisterSubmit = async (values) => {
    setLoading(true);
    const success = await register(values);
    setLoading(false);
    if (success) {
      onClose();
    }
  };

  const roleOptions = [
    { value: 'player', label: '🏏 Player / Athlete' },
    { value: 'team_manager', label: '👥 Team Manager / Captain' },
    { value: 'tournament_organizer', label: '🏆 Tournament Organizer' },
    { value: 'coach', label: '🎯 Coach / Sports Trainer' },
    { value: 'academy', label: '🏛️ Sports Academy' },
    { value: 'facility_owner', label: '🏟️ Facility / Ground Owner' },
    { value: 'content_creator', label: '📹 Content Creator / Streamer' },
    { value: 'business', label: '🛍️ Sports Business / Merchant' },
    { value: 'advisor', label: 'Pathway Advisor' },
    { value: 'partner', label: 'University, sports body, or sponsor' }
  ];

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={520}
      centered
      style={{ borderRadius: '16px' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: '#1F7A45',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontFamily: 'Fraunces, Georgia, serif',
            fontSize: '15px',
            color: '#FFFFFF',
            marginBottom: '8px'
          }}
        >
          PSP
        </div>
        <Title level={4} style={{ margin: 0, color: '#1A1814' }}>
          Welcome to Pakistan Sports Portal
        </Title>
        <Text type="secondary" style={{ fontSize: '15px' }}>
          Health is wealth. Let's get back to the grounds.
        </Text>
      </div>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        centered
        items={[
          {
            key: 'login',
            label: 'Sign In',
            children: (
              <Form form={loginForm} layout="vertical" onFinish={handleLoginSubmit}>
                <Alert
                  message="Demo Credentials Preset"
                  description="Click Sign In to authenticate as Hamza Tariq (Lahore Athlete & Captain) or enter custom credentials."
                  type="info"
                  showIcon
                  style={{ marginBottom: '16px', fontSize: '12px' }}
                />

                <Form.Item
                  label="Email Address"
                  name="email"
                  initialValue="hamza.tariq@youthsports.pk"
                  rules={[{ required: true, message: 'Please enter your email' }]}
                >
                  <Input prefix={<MailOutlined />} placeholder="e.g. yourname@domain.com" />
                </Form.Item>

                <Form.Item
                  label="Password"
                  name="password"
                  initialValue="YouthSports2026!"
                  rules={[{ required: true, message: 'Please enter your password' }]}
                >
                  <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                  style={{ height: '42px', fontSize: '15px', fontWeight: 600, marginTop: '8px' }}
                >
                  Sign In to Pakistan Sports Portal
                </Button>
              </Form>
            )
          },
          {
            key: 'register',
            label: 'Register Account',
            children: (
              <Form
                form={registerForm}
                layout="vertical"
                onFinish={handleRegisterSubmit}
                initialValues={{
                  role: 'player',
                  city: 'Lahore',
                  primarySport: 'Cricket',
                  skillLevel: 'intermediate'
                }}
              >
                <Form.Item
                  label="Full Name"
                  name="name"
                  rules={[{ required: true, message: 'Please enter your full name' }]}
                >
                  <Input prefix={<UserOutlined />} placeholder="e.g. Babar Azam" />
                </Form.Item>

                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item
                      label="Email"
                      name="email"
                      rules={[{ required: true, type: 'email', message: 'Valid email required' }]}
                    >
                      <Input prefix={<MailOutlined />} placeholder="athlete@pk.com" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label="Phone (WhatsApp)"
                      name="phone"
                      rules={[{ required: true, message: 'Phone number required' }]}
                    >
                      <Input prefix={<PhoneOutlined />} placeholder="+92 300 1234567" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label="Password"
                  name="password"
                  rules={[{ required: true, min: 8, message: 'Minimum 8 characters' }]}
                >
                  <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
                </Form.Item>

                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item
                      label="Primary Role"
                      name="role"
                      rules={[{ required: true, message: 'Select your role' }]}
                      extra="You can hold multiple roles on the portal."
                    >
                      <Select options={roleOptions} />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="City in Pakistan" name="city">
                      <Select>
                        {MOCK_CITIES.filter((c) => c !== 'All Cities').map((city) => (
                          <Option key={city} value={city}>
                            {city}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item label="Primary Sport" name="primarySport">
                      <Select>
                        {MOCK_SPORTS.map((s) => (
                          <Option key={s.id} value={s.name}>
                            {s.name}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Skill Level" name="skillLevel">
                      <Select>
                        <Option value="beginner">Beginner</Option>
                        <Option value="intermediate">Intermediate</Option>
                        <Option value="advanced">Advanced</Option>
                        <Option value="semi-pro">Semi-Pro</Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>

                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                  style={{ height: '42px', fontSize: '15px', fontWeight: 600, marginTop: '8px' }}
                >
                  Create Sports Account
                </Button>
              </Form>
            )
          }
        ]}
      />
    </Modal>
  );
};

export default AuthModal;
