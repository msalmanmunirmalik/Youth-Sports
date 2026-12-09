import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Select } from 'antd';
import { MOCK_MATCHES, MOCK_TOURNAMENTS, MOCK_STREAMS, MOCK_SPORTS, MOCK_CITIES, MOCK_FACILITIES, MOCK_TEAMS } from '../api/mockData';
import { useLocale } from '../context/LocaleContext';
import { BRAND } from '../theme/themeConfig';

const { Option } = Select;

const when = (value) => {
  if (!value) return '';
  const [date, time] = String(value).split(' ');
  const parsed = new Date(`${date}T${time || '00:00:00'}`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-PK', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: time ? 'numeric' : undefined,
    minute: time ? '2-digit' : undefined
  });
};

export const HomePage = ({ onOpenAuthModal, onOpenOrganizeMatch }) => {
  const navigate = useNavigate();
  const { t, isUrdu } = useLocale();
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedSport, setSelectedSport] = useState('All Sports');

  const live = MOCK_STREAMS.find((stream) => stream.status === 'live') || MOCK_STREAMS[0];
  const featured = MOCK_TOURNAMENTS[0];
  const recruiting = MOCK_TEAMS.find((team) => team.recruitmentStatus === 'open') || MOCK_TEAMS[0];
  const openMatches = MOCK_MATCHES.filter(
    (match) =>
      match.status === 'upcoming' &&
      (selectedCity === 'All Cities' || match.city === selectedCity) &&
      (selectedSport === 'All Sports' || match.sport === selectedSport)
  );
  const lead = openMatches[0];
  const rest = openMatches.slice(1, 5);
  const places = (match) => Math.max(0, (match.requiredPlayers || 0) - (match.confirmedPlayers || 0));

  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="home-eyebrow">Health is wealth</p>
          <h1>{isUrdu ? BRAND.headlineUr : BRAND.headline}</h1>
          <p className="home-lead">{isUrdu ? BRAND.subheadingUr : BRAND.subheading}</p>
          <div className="home-actions">
            <Button className="home-btn" type="primary" size="large" onClick={() => navigate('/discover')}>
              {t('findMatch')}
            </Button>
            <Button
              className="home-btn home-btn-quiet"
              size="large"
              onClick={() => (onOpenOrganizeMatch ? onOpenOrganizeMatch() : navigate('/matches'))}
            >
              {t('organizeMatch')}
            </Button>
          </div>
        </div>
      </section>

      <button type="button" className="home-score" onClick={() => navigate('/watch')}>
        <span>Live</span>
        <strong>{live.title}</strong>
        <em>{live.currentScore}</em>
        <b>Watch · {live.viewersCount.toLocaleString()}</b>
      </button>

      <section className="home-sheet">
        {lead ? (
          <article className="home-call">
            <p>{lead.matchFormat} · {lead.city}</p>
            <h2>{lead.title}</h2>
            <ul>
              <li>{when(lead.startTime)}</li>
              <li>{lead.venue}</li>
              <li>{lead.feePerPlayer ? `PKR ${lead.feePerPlayer} a player` : 'Free to play'}</li>
              <li>Called by {lead.creatorName}</li>
            </ul>
            <div className="home-seats" aria-label={`${lead.confirmedPlayers} of ${lead.requiredPlayers} places taken`}>
              {Array.from({ length: lead.requiredPlayers }).map((_, index) => (
                <i key={index} className={index < lead.confirmedPlayers ? 'is-in' : ''} />
              ))}
            </div>
            <p className="home-seat-note">{places(lead)} {places(lead) === 1 ? 'place' : 'places'} still open</p>
            <div className="home-actions">
              <Button className="home-btn" type="primary" onClick={() => navigate(`/matches?id=${lead.id}`)}>
                {t('joinMatchBtn')}
              </Button>
              <button type="button" className="home-text" onClick={() => navigate('/discover')}>
                Every open match
              </button>
            </div>
          </article>
        ) : (
          <p className="home-empty">Nothing open for that city and sport. Try another, or call a match yourself.</p>
        )}

        <aside className="home-rail">
          <p>The rest of the week</p>
          <div className="home-rail-filters">
            <Select value={selectedCity} onChange={setSelectedCity} style={{ width: '100%' }} aria-label="City">
              {MOCK_CITIES.map((city) => (
                <Option key={city} value={city}>{city}</Option>
              ))}
            </Select>
            <Select value={selectedSport} onChange={setSelectedSport} style={{ width: '100%' }} aria-label="Sport">
              <Option value="All Sports">{t('allSports')}</Option>
              {MOCK_SPORTS.map((sport) => (
                <Option key={sport.id} value={sport.name}>{isUrdu ? sport.nameUr : sport.name}</Option>
              ))}
            </Select>
          </div>
          {rest.length === 0 ? (
            <p className="home-empty">The rest of the week is clear.</p>
          ) : (
            <ul>
              {rest.map((match) => (
                <li key={match.id}>
                  <button type="button" onClick={() => navigate(`/matches?id=${match.id}`)}>
                    <span>{when(match.startTime)}</span>
                    <strong>{match.title}</strong>
                    <em>{match.city} · {places(match)} left</em>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>

      <section className="home-yard">
        <figure>
          <img src={MOCK_FACILITIES[0].image} alt="" />
          <figcaption>
            <span>{MOCK_FACILITIES[0].city}</span>
            <strong>{MOCK_FACILITIES[0].name}</strong>
            <em>PKR {MOCK_FACILITIES[0].hourlyRate.toLocaleString()} an hour · {MOCK_FACILITIES[0].openingHours}</em>
          </figcaption>
        </figure>
        <div>
          <p>The grounds</p>
          <h2>Book the hour. Bring the side.</h2>
          <ul>
            {MOCK_FACILITIES.map((ground) => (
              <li key={ground.id}>
                <button type="button" onClick={() => navigate('/facilities')}>
                  <strong>{ground.name}</strong>
                  <span>{ground.city} · {ground.typeLabel}</span>
                  <em>PKR {ground.hourlyRate.toLocaleString()}</em>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-cup">
        <div>
          <p>{featured.city} · {featured.registeredTeamsCount} of {featured.maxTeams} teams</p>
          <h2>{featured.title}</h2>
          <span>{when(featured.startDate)} – {when(featured.endDate)} · PKR {featured.prizePool.toLocaleString()}</span>
          <button type="button" className="home-text" onClick={() => navigate(`/tournaments?id=${featured.id}`)}>
            Enter a team
          </button>
        </div>
        <ol>
          {featured.standings.slice(0, 4).map((row) => (
            <li key={row.team}>
              <b>{row.position}</b>
              <strong>{row.team}</strong>
              <span>{row.points} pts</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-close">
        <div>
          <p>{recruiting.city} · {recruiting.sport}</p>
          <h2>{recruiting.name}</h2>
          <span>{recruiting.recruitmentNotes}</span>
        </div>
        <div className="home-actions">
          <Button className="home-btn" type="primary" onClick={() => (onOpenAuthModal ? onOpenAuthModal('register') : navigate('/teams'))}>
            Join the Portal
          </Button>
          <button type="button" className="home-text" onClick={() => navigate('/teams')}>
            See the clubs
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
