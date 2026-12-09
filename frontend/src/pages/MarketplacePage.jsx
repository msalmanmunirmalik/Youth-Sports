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
  InputNumber,
  Radio,
  Typography,
  Space,
  message
} from 'antd';
import {
  ShopOutlined,
  PlusOutlined,
  SearchOutlined,
  PhoneOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_MARKETPLACE, MOCK_CITIES } from '../api/mockData';
import { MarketplaceCard } from '../components/MarketplaceCard';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export const MarketplacePage = () => {
  const { user } = useAuth();
  const { triggerPushAlert } = useNotifications();

  const [items, setItems] = useState(MOCK_MARKETPLACE);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [searchQuery, setSearchQuery] = useState('');

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [inquiryModalItem, setInquiryModalItem] = useState(null);

  const [form] = Form.useForm();

  const handleCreateSubmit = async (values) => {
    try {
      const res = await apiClient.request('/marketplace', {
        method: 'POST',
        body: JSON.stringify(values)
      });
      if (res.success) {
        message.success('Marketplace listing published successfully!');
        triggerPushAlert('Listing Published', `"${values.title}" has been listed.`);
        form.resetFields();
        setCreateModalOpen(false);
        setItems([res.data, ...items]);
      }
    } catch (e) {
      message.error('Failed to create listing');
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesCity = selectedCity === 'All Cities' || item.city === selectedCity;
    const matchesQuery = !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesCity && matchesQuery;
  });

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            PAKISTAN SPORTS MARKETPLACE
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Products, Services & Talent Opportunities
          </Title>
          <Text type="secondary">
            Authentic Sialkot willow bats, certified coaches, referees, sports photographers, and open academy trials.
          </Text>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setCreateModalOpen(true)}
          style={{ fontWeight: 600, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
        >
          Create Listing
        </Button>
      </div>

      {/* Category Tabs & Filter Bar */}
      <Card style={{ borderRadius: '16px', marginBottom: '32px', border: '1px solid #E2D9C8' }} bodyStyle={{ padding: '20px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={10}>
            <Radio.Group
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              buttonStyle="solid"
            >
              <Radio.Button value="all">All Items</Radio.Button>
              <Radio.Button value="products">🛍️ Products</Radio.Button>
              <Radio.Button value="services">🎯 Services</Radio.Button>
              <Radio.Button value="opportunities">🏆 Opportunities</Radio.Button>
            </Radio.Group>
          </Col>
          <Col xs={12} md={8}>
            <Input
              prefix={<SearchOutlined style={{ color: '#1A1814' }} />}
              placeholder="Search gear, coaching, or trials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} md={6}>
            <Select style={{ width: '100%' }} value={selectedCity} onChange={setSelectedCity}>
              {MOCK_CITIES.map((c) => (
                <Option key={c} value={c}>{c}</Option>
              ))}
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Items Grid */}
      <Row gutter={[24, 24]}>
        {filteredItems.map((item) => (
          <Col xs={24} sm={12} lg={6} key={item.id}>
            <MarketplaceCard
              item={item}
              onInquire={(i) => setInquiryModalItem(i)}
            />
          </Col>
        ))}
      </Row>

      {/* ========================================================================
          MODAL 1: CREATE LISTING WIZARD
          ======================================================================== */}
      <Modal
        title="Create Marketplace Listing"
        open={createModalOpen}
        onCancel={() => setCreateModalOpen(false)}
        footer={null}
        width={560}
        centered
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateSubmit}
          initialValues={{
            category: 'products',
            city: user?.city || 'Lahore',
            price: 5000
          }}
        >
          <Form.Item label="Listing Category" name="category" rules={[{ required: true }]}>
            <Select>
              <Option value="products">Products (Equipment, Sportswear, Shoes)</Option>
              <Option value="services">Services (Coaching, Referees, Photography)</Option>
              <Option value="opportunities">Opportunities (Scholarships, Club Trials, Academy Admissions)</Option>
            </Select>
          </Form.Item>

          <Form.Item label="Subcategory / Tag" name="subcategory" rules={[{ required: true }]}>
            <Input placeholder="e.g. Cricket Equipment, 1-on-1 Coaching, Fast Bowling Trials" />
          </Form.Item>

          <Form.Item label="Listing Title" name="title" rules={[{ required: true }]}>
            <Input placeholder="e.g. Sialkot Grade 1 English Willow Bat" />
          </Form.Item>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Price (PKR)" name="price">
                <InputNumber min={0} step={500} style={{ width: '100%' }} placeholder="0 for Free/Trial" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="City in Pakistan" name="city">
                <Select>
                  {MOCK_CITIES.filter((c) => c !== 'All Cities').map((city) => (
                    <Option key={city} value={city}>{city}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Contact Phone" name="phone">
                <Input placeholder="+92 300 1234567" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="WhatsApp Number" name="whatsapp">
                <Input placeholder="+92 300 1234567" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Description" name="description" rules={[{ required: true }]}>
            <TextArea rows={3} placeholder="Full details, specifications, coaching curriculum, or trial requirements..." />
          </Form.Item>

          <Form.Item label="Image URL (Optional)" name="image">
            <Input placeholder="https://images.unsplash.com/..." />
          </Form.Item>

          <Button type="primary" htmlType="submit" block size="large" style={{ backgroundColor: '#1F7A45', borderColor: '#1F7A45', height: '46px', fontWeight: 700 }}>
            Publish Listing
          </Button>
        </Form>
      </Modal>

      {/* ========================================================================
          MODAL 2: INQUIRY & CONTACT SELLER
          ======================================================================== */}
      {inquiryModalItem && (
        <Modal
          title={inquiryModalItem.title}
          open={!!inquiryModalItem}
          onCancel={() => setInquiryModalItem(null)}
          footer={[
            <Button key="close" onClick={() => setInquiryModalItem(null)}>
              Close
            </Button>
          ]}
          width={520}
          centered
        >
          <div style={{ background: '#FFFFFF', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <Text type="secondary" style={{ fontSize: '12px' }}>PRICE / OFFER</Text>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#1A1814' }}>
                  {inquiryModalItem.price > 0 ? `PKR ${inquiryModalItem.price.toLocaleString()}` : 'FREE / TRIAL'}
                </div>
              </div>
              <Tag color="blue">{inquiryModalItem.city}</Tag>
            </div>
          </div>

          <Paragraph style={{ lineHeight: 1.6, color: '#1A1814', marginBottom: '20px' }}>
            {inquiryModalItem.description}
          </Paragraph>

          <Card size="small" style={{ borderRadius: '10px', background: '#FFFFFF', border: '1px solid #FFFFFF' }}>
            <div style={{ fontWeight: 700, color: '#1A1814', marginBottom: '4px' }}>
              Contact {inquiryModalItem.sellerName}:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
              <div>📞 Phone: <b>{inquiryModalItem.phone}</b></div>
              {inquiryModalItem.whatsapp && (
                <div>💬 WhatsApp: <b>{inquiryModalItem.whatsapp}</b></div>
              )}
            </div>
          </Card>
        </Modal>
      )}
    </div>
  );
};

export default MarketplacePage;
