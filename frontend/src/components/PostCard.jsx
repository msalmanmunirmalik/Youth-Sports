import React, { useState } from 'react';
import { Card, Avatar, Button, Space, Tag, Input, Typography } from 'antd';
import {
  HeartOutlined,
  HeartFilled,
  CommentOutlined,
  ShareAltOutlined,
  CheckCircleFilled,
  SendOutlined
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';

const { Text, Paragraph } = Typography;

export const PostCard = ({ post, onLike, onComment }) => {
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikesCount((prev) => Math.max(0, prev - 1));
    } else {
      setLiked(true);
      setLikesCount((prev) => prev + 1);
      if (onLike) onLike(post.id);
    }
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    const newComment = {
      id: Date.now(),
      author: user?.name || 'Hamza Tariq',
      text: commentText.trim(),
      time: 'Just now'
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText('');
    if (onComment) onComment(post.id, commentText.trim());
  };

  return (
    <Card
      style={{
        borderRadius: '16px',
        border: '1px solid #E2D9C8',
        marginBottom: '20px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
      }}
      bodyStyle={{ padding: '20px' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <Space size={12}>
          <Avatar size={48} src={post.authorAvatar}>
            {post.author?.charAt(0)}
          </Avatar>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Text strong style={{ fontSize: '15px', color: '#1A1814' }}>
                {post.author}
              </Text>
              <CheckCircleFilled style={{ color: '#1A1814', fontSize: '14px' }} />
            </div>
            <div style={{ fontSize: '12px', color: '#1A1814' }}>
              {post.authorCity} • {post.createdAt}
            </div>
          </div>
        </Space>
        {post.sport && (
          <Tag color="#1F7A45" style={{ fontWeight: 600 }}>
            {post.sport}
          </Tag>
        )}
      </div>

      {/* Content */}
      <Paragraph style={{ fontSize: '14px', lineHeight: '1.6', color: '#1A1814', marginBottom: post.image ? '14px' : '6px' }}>
        {post.content}
      </Paragraph>

      {/* Attached Media */}
      {post.image && (
        <div style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
          <img
            alt="Sports update"
            src={post.image}
            style={{ width: '100%', maxHeight: '420px', objectFit: 'cover' }}
          />
        </div>
      )}

      {/* Engagement Actions */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid #FFFFFF',
          paddingTop: '12px'
        }}
      >
        <Space size={16}>
          <Button
            type="text"
            icon={liked ? <HeartFilled style={{ color: '#1A1814' }} /> : <HeartOutlined />}
            onClick={handleLike}
            style={{ color: liked ? '#1F7A45' : '#1F7A45', fontWeight: 600 }}
          >
            {likesCount} Likes
          </Button>
          <Button
            type="text"
            icon={<CommentOutlined />}
            onClick={() => setShowComments(!showComments)}
            style={{ color: '#1A1814', fontWeight: 600 }}
          >
            {comments.length} Comments
          </Button>
        </Space>
        <Button type="text" icon={<ShareAltOutlined />} style={{ color: '#1A1814' }}>
          Share
        </Button>
      </div>

      {/* Comment Section Drawer / Inline */}
      {showComments && (
        <div style={{ marginTop: '16px', borderTop: '1px dashed #1F7A45', paddingTop: '14px' }}>
          {/* Comments List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
            {comments.map((c) => (
              <div
                key={c.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  border: '1px solid #FFFFFF'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <Text strong style={{ color: '#1A1814' }}>{c.author}</Text>
                  <span style={{ color: '#1A1814' }}>{c.time}</span>
                </div>
                <div style={{ fontSize: '13px', color: '#1A1814', marginTop: '4px' }}>{c.text}</div>
              </div>
            ))}
          </div>

          {/* Add comment box */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <Input
              placeholder="Write a sports comment or cheer..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onPressEnter={handleAddComment}
            />
            <Button type="primary" icon={<SendOutlined />} onClick={handleAddComment} />
          </div>
        </div>
      )}
    </Card>
  );
};

export default PostCard;
