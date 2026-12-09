import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Input,
  Select,
  Button,
  Tag,
  Modal,
  Form,
  DatePicker,
  TimePicker,
  Typography,
  Rate,
  Space,
  message
} from 'antd';
import {
  EnvironmentOutlined,
  SearchOutlined,
  ClockCircleOutlined,
  PhoneOutlined,
  CalendarOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_FACILITIES, MOCK_CITIES } from '../api/mockData';
import { FacilityCard } from '../components/FacilityCard';
import { OpenStreetMap } from '../components/OpenStreetMap';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

export const FacilitiesPage = () => {
  const { user } = useAuth();
  const { triggerPushAlert } = useNotifications();

  const [facilities, setFacilities] = useState(MOCK_FACILITIES);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFacilityForMap, setSelectedFacilityForMap] = useState(null);
  const [bookingFacility, setBookingFacility] = useState(null);

  const [form] = Form.useForm();

  const handleBookingSubmit = async (values) => {
    try {
      message.success(`Booking request submitted for ${bookingFacility.name}! Ground owner will confirm your slot.`);
      triggerPushAlert('Booking Request Received', `Booking request for ${bookingFacility.name} received.`);
      setBookingFacility(null);
      form.resetFields();
    } catch (e) {
      message.error('Failed to submit booking');
    }
  };

  const filteredFacilities = facilities.filter((f) => {
    const matchesCity = selectedCity === 'All Cities' || f.city === selectedCity;
    const matchesType = selectedType === 'all' || f.type === selectedType;
    const matchesQuery = !searchQuery || f.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesType && matchesQuery;
  });

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
          VERIFIED VENUES ACROSS PAKISTAN
        </div>
        <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
          Sports Facilities & Ground Booking
        </Title>
        <Text type="secondary">
          Cricket grounds, football turfs, badminton courts, and indoor sports complexes with OpenStreetMap navigation.
        </Text>
      </div>

      {/* Filter Bar */}
      <Card style={{ borderRadius: '16px', marginBottom: '32px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '20px' }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={10}>
            <Input
              prefix={<SearchOutlined style={{ color: '#1A1814' }} />}
              placeholder="Search ground or sports facility..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} md={7}>
            <Select style={{ width: '100%' }} value={selectedCity} onChange={setSelectedCity}>
              {MOCK_CITIES.map((c) => (
                <Option key={c} value={c}>{c}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} md={7}>
            <Select style={{ width: '100%' }} value={selectedType} onChange={setSelectedType}>
              <Option value="all">All Facility Types</Option>
              <Option value="cricket_ground">Cricket Grounds</Option>
              <Option value="football_turf">Football Turfs</Option>
              <Option value="badminton_court">Badminton Courts</Option>
              <Option value="indoor_complex">Indoor Complexes</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Interactive Map & Facilities Grid */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={15}>
          <Row gutter={[20, 20]}>
            {filteredFacilities.map((fac) => (
              <Col xs={24} sm={12} key={fac.id}>
                <FacilityCard
                  facility={fac}
                  onBook={(f) => setBookingFacility(f)}
                  onViewMap={(f) => setSelectedFacilityForMap(f)}
                />
              </Col>
            ))}
          </Row>
        </Col>

        {/* OpenStreetMap Side Panel */}
        <Col xs={24} lg={9}>
          <div style={{ position: 'sticky', top: '90px' }}>
            <Card
              title={
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <EnvironmentOutlined style={{ color: '#1A1814' }} />
                  <span>OpenStreetMap Ground Navigator</span>
                </div>
              }
              style={{ borderRadius: '16px', overflow: 'hidden' }}
              bodyStyle={{ padding: '10px' }}
            >
              <OpenStreetMap
                height="460px"
                center={
                  selectedFacilityForMap
                    ? [selectedFacilityForMap.latitude, selectedFacilityForMap.longitude]
                    : [31.4682, 74.3912]
                }
                zoom={selectedFacilityForMap ? 15 : 12}
                markers={filteredFacilities}
              />
              <div style={{ padding: '12px 6px 4px 6px', fontSize: '12px', color: '#1A1814' }}>
                Showing verified sporting grounds across Lahore, Karachi, and Islamabad with floodlights & artificial turfs.
              </div>
            </Card>
          </div>
        </Col>
      </Row>

      {/* ========================================================================
          BOOK GROUND MODAL
          ======================================================================== */}
      {bookingFacility && (
        <Modal
          title={`Book Slot: ${bookingFacility.name}`}
          open={!!bookingFacility}
          onCancel={() => setBookingFacility(null)}
          footer={null}
          width={520}
          centered
        >
          <div style={{ background: '#FFFFFF', padding: '14px', borderRadius: '10px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <Text strong style={{ color: '#1A1814' }}>{bookingFacility.name}</Text>
                <div style={{ fontSize: '12px', color: '#1A1814' }}>{bookingFacility.address}</div>
              </div>
              <Tag color="#1F7A45" style={{ fontSize: '13px', fontWeight: 700, padding: '4px 8px' }}>
                PKR {bookingFacility.hourlyRate} / hr
              </Tag>
            </div>
          </div>

          <Form form={form} layout="vertical" onFinish={handleBookingSubmit}>
            <Form.Item label="Booking Date" name="date" rules={[{ required: true }]}>
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>

            <Row gutter={12}>
              <Col span={12}>
                <Form.Item label="Start Time" name="startTime" rules={[{ required: true }]}>
                  <TimePicker format="HH:mm" style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="End Time" name="endTime" rules={[{ required: true }]}>
                  <TimePicker format="HH:mm" style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="Special Requests / Notes" name="notes">
              <Input placeholder="e.g. Need floodlights turned on, request 2 extra white balls" />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45', height: '46px', fontWeight: 700 }}
            >
              Submit Ground Booking Request
            </Button>
          </Form>
        </Modal>
      )}
    </div>
  );
};

export default FacilitiesPage;
