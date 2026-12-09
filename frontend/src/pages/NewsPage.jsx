import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Input,
  Button,
  Tag,
  Modal,
  Form,
  Select,
  Typography,
  Space,
  message
} from 'antd';
import {
  ReadOutlined,
  PlusOutlined,
  CalendarOutlined,
  UserOutlined,
  BookOutlined
} from '@ant-design/icons';
import { apiClient } from '../api/apiClient';
import { MOCK_ARTICLES, MOCK_SPORTS } from '../api/mockData';
import { useAuth } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export const NewsPage = () => {
  const { user } = useAuth();
  const [articles, setArticles] = useState(MOCK_ARTICLES);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [form] = Form.useForm();

  const handlePublishSubmit = (values) => {
    const newArticle = {
      id: articles.length + 1,
      title: values.title,
      slug: values.title.toLowerCase().replace(/\s+/g, '-'),
      author: user?.name || 'Sports Journalist',
      sport: values.sport,
      category: values.category,
      date: 'Just now',
      readTime: '3 min read',
      image: values.image || 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=450&fit=crop',
      summary: values.summary,
      content: values.content
    };

    setArticles([newArticle, ...articles]);
    setPublishModalOpen(false);
    form.resetFields();
    message.success('Article published on Pakistan Sports Portal.');
  };

  return (
    <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#1A1814', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>
            PAKISTAN SPORTS DESK
          </div>
          <Title level={2} style={{ margin: '4px 0 0 0', color: '#1A1814' }}>
            Sports News & Grassroots Editorial
          </Title>
          <Text type="secondary">
            In-depth coverage of tape-ball tournaments, futsal leagues, training guides, and player stories.
          </Text>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setPublishModalOpen(true)}
          style={{ fontWeight: 600, backgroundColor: '#1F7A45', borderColor: '#1F7A45' }}
        >
          Publish Article
        </Button>
      </div>

      {/* Featured Articles Grid */}
      <Row gutter={[24, 24]}>
        {articles.map((art) => (
          <Col xs={24} md={12} key={art.id}>
            <Card
              hoverable
              onClick={() => setSelectedArticle(art)}
              cover={
                <div style={{ height: '240px', overflow: 'hidden' }}>
                  <img src={art.image} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              }
              style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #E2D9C8', height: '100%' }}
              bodyStyle={{ padding: '24px' }}
            >
              <Space style={{ marginBottom: '10px' }}>
                <Tag color="#1F7A45">{art.sport}</Tag>
                <Tag color="#1F7A45">{art.category}</Tag>
              </Space>

              <Title level={4} style={{ margin: '0 0 10px 0', color: '#1A1814' }}>
                {art.title}
              </Title>

              <Paragraph style={{ color: '#1A1814', fontSize: '14px', lineHeight: 1.6, marginBottom: '16px' }}>
                {art.summary}
              </Paragraph>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #FFFFFF', paddingTop: '14px', fontSize: '12px', color: '#1A1814' }}>
                <span>✍️ {art.author}</span>
                <span>⏱️ {art.readTime} • {art.date}</span>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <Modal
          open={!!selectedArticle}
          onCancel={() => setSelectedArticle(null)}
          footer={[
            <Button key="close" onClick={() => setSelectedArticle(null)}>
              Close
            </Button>
          ]}
          width={700}
          centered
        >
          <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '8px' }}>
            <Tag color="#1F7A45" style={{ marginBottom: '8px' }}>{selectedArticle.category}</Tag>
            <Title level={3} style={{ color: '#1A1814', marginBottom: '8px' }}>
              {selectedArticle.title}
            </Title>
            <div style={{ fontSize: '13px', color: '#1A1814', marginBottom: '16px' }}>
              By <b>{selectedArticle.author}</b> • {selectedArticle.date} ({selectedArticle.readTime})
            </div>
            <img src={selectedArticle.image} alt="" style={{ width: '100%', borderRadius: '12px', marginBottom: '20px' }} />
            <Paragraph style={{ fontSize: '15px', lineHeight: '1.8', color: '#1A1814' }}>
              {selectedArticle.content}
            </Paragraph>
          </div>
        </Modal>
      )}

      {/* Publish Article Modal */}
      <Modal
        title="Publish Sports News or Article"
        open={publishModalOpen}
        onCancel={() => setPublishModalOpen(false)}
        footer={null}
        width={600}
        centered
      >
        <Form form={form} layout="vertical" onFinish={handlePublishSubmit}>
          <Form.Item label="Article Headline" name="title" rules={[{ required: true }]}>
            <Input placeholder="e.g. Tactical Breakdown: The Rise of Fast Bowlers in Rawalpindi" />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Sport" name="sport" initialValue="Cricket">
                <Select>
                  {MOCK_SPORTS.map((s) => (
                    <Option key={s.id} value={s.name}>{s.name}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Category" name="category" initialValue="Analysis & Features">
                <Select>
                  <Option value="Analysis & Features">Analysis & Features</Option>
                  <Option value="Match Reports">Match Reports</Option>
                  <Option value="Interviews & Stories">Interviews & Stories</Option>
                  <Option value="Training Guides">Training Guides</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="Cover Image URL (Optional)" name="image">
            <Input placeholder="https://..." />
          </Form.Item>
          <Form.Item label="Short Summary" name="summary" rules={[{ required: true }]}>
            <Input placeholder="A 2-sentence summary of the article..." />
          </Form.Item>
          <Form.Item label="Article Content" name="content" rules={[{ required: true }]}>
            <TextArea rows={6} placeholder="Full story, match analysis, and quotes..." />
          </Form.Item>
          <Button type="primary" htmlType="submit" block size="large" style={{ backgroundColor: '#1F7A45', height: '46px' }}>
            Publish to the Portal
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default NewsPage;
