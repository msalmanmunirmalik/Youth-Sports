import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Form, Input, Modal, Select, message } from 'antd';
import { apiClient } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import {
  ASSESSMENT_FEE,
  MOCK_PATHWAYS,
  MOCK_PARTNERS,
  PATHWAY_TYPES,
  explainFit,
  fileReady,
  readAthleteFile,
  typeLabel
} from '../pathways/pathways';

const { TextArea } = Input;

export const PathwaysPage = () => {
  const { user, activeRole } = useAuth();
  const file = readAthleteFile(user);
  const [type, setType] = useState('all');
  const [sport, setSport] = useState('All');
  const [items, setItems] = useState(MOCK_PATHWAYS);
  const [partners, setPartners] = useState(MOCK_PARTNERS);
  const [requests, setRequests] = useState([]);
  const [askOpen, setAskOpen] = useState(false);
  const [postOpen, setPostOpen] = useState(false);
  const [picks, setPicks] = useState({});
  const [form] = Form.useForm();

  const load = async () => {
    const res = await apiClient.request('/pathways');
    if (!res?.success || !res.data) return;
    setItems(res.data.pathways || []);
    setPartners(res.data.partners || []);
    setRequests(res.data.requests || []);
  };

  useEffect(() => {
    load();
  }, [activeRole, user?.id]);

  const sports = ['All', ...new Set(items.map((item) => item.sport))];
  const canPost = activeRole === 'advisor' || activeRole === 'partner';
  const mine = requests.find((item) => item.athleteId === user?.id) || null;
  const queue = requests.filter((item) => item.status === 'paid');

  const rows = useMemo(
    () =>
      items
        .filter((item) => type === 'all' || item.type === type)
        .filter((item) => sport === 'All' || item.sport === sport)
        .map((item) => ({ ...item, fit: explainFit(file, item) })),
    [items, type, sport, file]
  );

  const shortlistOf = (request) =>
    (request?.shortlist || [])
      .map((id) => items.find((item) => item.id === id))
      .filter(Boolean);

  const ask = async (values) => {
    const res = await apiClient.request('/pathways/requests', {
      method: 'POST',
      body: JSON.stringify({ note: values.note || '', file })
    });
    if (!res?.success) {
      message.error(res?.message || 'The request was not saved.');
      return;
    }
    setAskOpen(false);
    message.success(res.message);
    load();
  };

  const pay = async () => {
    if (!mine) return;
    const res = await apiClient.request(`/pathways/requests/${mine.id}/pay`, { method: 'POST', body: '{}' });
    if (!res?.success) {
      message.error(res?.message || 'The fee was not recorded.');
      return;
    }
    message.success(res.data?.payment ? `Paid. Receipt ${res.data.payment.reference}` : res.message);
    load();
  };

  const post = async (values) => {
    const study = values.study && values.study !== 'Any' ? [values.study] : [];
    const res = await apiClient.request('/pathways', {
      method: 'POST',
      body: JSON.stringify({ ...values, study })
    });
    if (!res?.success) {
      message.error(res?.message || 'The pathway was not posted.');
      return;
    }
    form.resetFields();
    setPostOpen(false);
    message.success('Pathway posted. It stays on the board.');
    load();
  };

  const togglePick = (requestId, pathwayId) => {
    setPicks((current) => {
      const chosen = current[requestId] || [];
      const next = chosen.includes(pathwayId)
        ? chosen.filter((id) => id !== pathwayId)
        : chosen.length >= 3
          ? chosen
          : [...chosen, pathwayId];
      return { ...current, [requestId]: next };
    });
  };

  const answer = async (request) => {
    const pathwayIds = picks[request.id] || [];
    const res = await apiClient.request(`/pathways/requests/${request.id}/shortlist`, {
      method: 'POST',
      body: JSON.stringify({ pathwayIds, note: 'Read against the file on the desk.' })
    });
    if (!res?.success) {
      message.error(res?.message || 'The shortlist was not saved.');
      return;
    }
    message.success('Shortlist returned.');
    load();
  };

  return (
    <div className="pathways">
      <header className="pathways-head">
        <p>Guidance</p>
        <h1>A place your sporting record can open.</h1>
        <span>
          The desk reads your achievements, your study, and your experience, then names the scholarships, admissions, sponsorships, and brand work that fit.
        </span>
      </header>

      <section className="pathways-file">
        <div>
          <p>Your file</p>
          <h2>{user?.name || 'Sign in to use your file'}</h2>
          {fileReady(file) ? (
            <ul>
              <li>{file.sport} · {file.level || 'Level not added'}</li>
              <li>{file.institution || 'Institution not added'}{file.fieldOfStudy ? ` · ${file.fieldOfStudy}` : ''}</li>
              <li>{file.studyStage}</li>
              <li>{file.seeking}</li>
            </ul>
          ) : (
            <span>The file needs a sport, a sporting record, and where you are in your study.</span>
          )}
          <Link to="/profile#edit">Edit the file</Link>
        </div>
        <div className="pathways-ask">
          <p>The desk</p>
          <h2>Profile assessment</h2>
          {!mine && (
            <>
              <span>An advisor reads the file and returns up to three pathways. The fee is PKR {ASSESSMENT_FEE.toLocaleString()}.</span>
              <Button type="primary" className="home-btn" onClick={() => setAskOpen(true)}>
                Request an assessment
              </Button>
            </>
          )}
          {mine?.status === 'awaiting_payment' && (
            <>
              <span>The request is saved. Pay PKR {mine.fee.toLocaleString()} and it goes to an advisor.</span>
              <Button type="primary" className="home-btn" onClick={pay}>
                Pay PKR {Number(mine.fee).toLocaleString()}
              </Button>
            </>
          )}
          {mine?.status === 'paid' && (
            <strong>Paid. Receipt {mine.paymentReference}. An advisor is reading the file.</strong>
          )}
          {mine?.status === 'answered' && (
            <div className="pathways-short">
              <strong>{mine.advisorName ? `${mine.advisorName} returned a shortlist.` : 'Your shortlist is ready.'}</strong>
              {mine.advisorNote && <span>{mine.advisorNote}</span>}
              <ul>
                {shortlistOf(mine).map((item) => (
                  <li key={item.id}>{item.title}</li>
                ))}
              </ul>
            </div>
          )}
          {canPost && (
            <button type="button" className="home-text" onClick={() => setPostOpen(true)}>
              Post a pathway
            </button>
          )}
        </div>
      </section>

      {activeRole === 'advisor' && (
        <section className="pathways-queue">
          <p>Advisor desk</p>
          <h2>Paid requests</h2>
          {queue.length === 0 ? (
            <span>No paid assessment is waiting.</span>
          ) : (
            queue.map((request) => (
              <article key={request.id}>
                <h3>{request.athleteName}</h3>
                <span>
                  {request.file?.sport} · {request.file?.level} · {request.file?.studyStage} · {request.file?.seeking}
                </span>
                <span>Receipt {request.paymentReference} · PKR {Number(request.fee).toLocaleString()}</span>
                {request.note && <span>{request.note}</span>}
                <div className="pathways-picks">
                  {items.map((item) => {
                    const chosen = (picks[request.id] || []).includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={chosen ? 'is-on' : ''}
                        onClick={() => togglePick(request.id, item.id)}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
                <Button type="primary" className="home-btn" onClick={() => answer(request)}>
                  Return the shortlist
                </Button>
              </article>
            ))
          )}
        </section>
      )}

      <div className="pathways-filters">
        {PATHWAY_TYPES.map((item) => (
          <button key={item.id} type="button" className={type === item.id ? 'is-on' : ''} onClick={() => setType(item.id)}>
            {item.label}
          </button>
        ))}
        <Select value={sport} onChange={setSport} style={{ width: 180 }} options={sports.map((name) => ({ value: name, label: name }))} />
      </div>

      <section className="pathways-list">
        {rows.length === 0 ? (
          <p className="home-empty">Nothing in that filter.</p>
        ) : (
          rows.map((item) => (
            <article key={item.id} className={item.fit.fits ? 'is-fit' : ''}>
              <p>{typeLabel(item.type)} · {item.city}, {item.country}</p>
              <h3>{item.title}</h3>
              <span>{item.partner} · {item.sport}{item.minLevel ? ` · ${item.minLevel}` : ''} · {item.deadline}</span>
              <span>{item.offer}</span>
              {item.postedBy && <span>Posted by {item.postedBy}</span>}
              <em>{item.fit.sentence}</em>
            </article>
          ))
        )}
      </section>

      <section className="pathways-partners">
        <p>Partners</p>
        <h2>Who can open a place</h2>
        <ul>
          {partners.map((partner) => (
            <li key={partner.id}>
              <strong>{partner.name}</strong>
              <span>{partner.kind} · {partner.city}</span>
              <em>{partner.offers}</em>
            </li>
          ))}
        </ul>
      </section>

      <Modal title="Request an assessment" open={askOpen} onCancel={() => setAskOpen(false)} footer={null} destroyOnClose>
        <p style={{ color: '#5E584E' }}>
          The request is kept. You then pay PKR {ASSESSMENT_FEE.toLocaleString()}, and the receipt is what lets an advisor answer.
        </p>
        <Form layout="vertical" onFinish={ask} requiredMark={false}>
          <Form.Item name="note" label="Anything the advisor should know">
            <TextArea rows={3} />
          </Form.Item>
          <Button type="primary" htmlType="submit" style={{ background: '#1F7A45', borderColor: '#1F7A45' }}>
            Save the request
          </Button>
        </Form>
      </Modal>

      <Modal title="Post a pathway" open={postOpen} onCancel={() => setPostOpen(false)} footer={null} destroyOnClose>
        <Form
          form={form}
          layout="vertical"
          onFinish={post}
          requiredMark={false}
          initialValues={{
            partner: user?.roleProfiles?.partner?.organizationName || user?.name,
            country: 'Pakistan',
            minLevel: 'intermediate',
            study: 'Any'
          }}
        >
          <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Name the pathway' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="type" label="Kind" rules={[{ required: true, message: 'Choose a kind' }]}>
            <Select options={PATHWAY_TYPES.filter((item) => item.id !== 'all').map((item) => ({ value: item.id, label: item.label }))} />
          </Form.Item>
          <Form.Item name="partner" label="Partner" rules={[{ required: true, message: 'Name the partner' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="sport" label="Sport" rules={[{ required: true, message: 'Name the sport' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="city" label="City" rules={[{ required: true, message: 'Name the city' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="country" label="Country">
            <Input />
          </Form.Item>
          <Form.Item name="minLevel" label="Level it needs">
            <Select options={['beginner', 'intermediate', 'advanced', 'semi-pro'].map((level) => ({ value: level, label: level }))} />
          </Form.Item>
          <Form.Item name="study" label="Study it needs">
            <Select options={['Any', 'In school', 'In college', 'In university', 'Graduated'].map((stage) => ({ value: stage, label: stage }))} />
          </Form.Item>
          <Form.Item name="deadline" label="Deadline">
            <Input placeholder="Open" />
          </Form.Item>
          <Form.Item name="offer" label="What it offers" rules={[{ required: true, message: 'Say what it offers' }]}>
            <TextArea rows={3} />
          </Form.Item>
          <Button type="primary" htmlType="submit" style={{ background: '#1F7A45', borderColor: '#1F7A45' }}>
            Post
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default PathwaysPage;
