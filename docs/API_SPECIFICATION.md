# KhelHub RESTful API Specification (v1)

**Framework:** PHP 8 CodeIgniter 4  
**Base URL:** `https://api.khelhub.pk/api/v1` (or `http://localhost:8080/api/v1`)  
**Auth Scheme:** Bearer JWT (JSON Web Token, HS256)  
**Content-Type:** `application/json`

---

## 1. Authentication & Multi-Role Endpoints

### `POST /auth/register`
Register a new user with single or multiple platform roles.
- **Request Body:**
```json
{
  "name": "Hamza Tariq",
  "email": "hamza@khelhub.pk",
  "password": "Password123!",
  "phone": "+92 300 1234567",
  "city": "Lahore",
  "province": "Punjab",
  "role": "player",
  "primary_sport": "Cricket",
  "skill_level": "intermediate",
  "playing_position": "Top-order Batsman"
}
```
- **Response (201 Created):**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "user": {
      "id": 1,
      "uuid": "usr-1001",
      "name": "Hamza Tariq",
      "email": "hamza@khelhub.pk",
      "city": "Lahore",
      "roles": ["player"],
      "active_role": "player"
    }
  }
}
```

### `POST /auth/login`
Authenticate user with email and password.
- **Request Body:**
```json
{
  "email": "hamza@khelhub.pk",
  "password": "Password123!"
}
```
- **Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1Ni...",
    "user": {
      "id": 1,
      "uuid": "usr-1001",
      "name": "Hamza Tariq",
      "email": "hamza@khelhub.pk",
      "roles": ["player", "team_manager"],
      "active_role": "player"
    }
  }
}
```

### `POST /auth/switch-role` (Requires JWT)
Switch user's current active role context.
- **Request Body:**
```json
{ "role": "team_manager" }
```

---

## 2. Matches & Discovery Endpoints

### `GET /matches`
Filter and discover matches in Pakistan.
- **Query Parameters:**
  - `sport`: cricket, football, badminton, tennis, basketball
  - `city`: Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, etc.
  - `status`: upcoming, live, completed
  - `skill`: all, beginner, intermediate, advanced, semi-pro
  - `page`: default 1
  - `per_page`: default 12
- **Response (200 OK):** Standard paginated array with match metadata, coordinates for OpenStreetMap, slot counts, and fee.

### `POST /matches` (Requires JWT)
Create / Organize a match.
- **Request Body:**
```json
{
  "title": "Model Town Friday Floodlight T20",
  "sport_id": 1,
  "match_format": "T20 Tapeball",
  "city": "Lahore",
  "venue_name": "Model Town Ground C-Block",
  "venue_address": "C-Block Model Town, Lahore",
  "latitude": 31.4820,
  "longitude": 74.3210,
  "start_time": "2026-10-24 19:30:00",
  "required_players": 16,
  "skill_level": "intermediate",
  "fee_per_player": 500,
  "rules_notes": "White tape ball, floodlights active"
}
```

### `POST /matches/{id}/join` (Requires JWT)
Join an open match slot.

### `POST /matches/{id}/results` (Requires JWT - Organizer/Captain)
Publish final score and result summary.
- **Request Body:**
```json
{
  "winner_side": "side_a",
  "score_side_a": "184/5 (20.0)",
  "score_side_b": "172/9 (20.0)",
  "result_summary": "Lahore Badshahs won by 12 runs",
  "player_of_the_match_id": 1
}
```

---

## 3. Teams & Clubs Endpoints

- `GET /teams`: List clubs and teams with city and sport filters.
- `GET /teams/{id}`: Team profile, roster, admin, win rate stats.
- `POST /teams`: Create team and assign creator as captain.
- `POST /teams/{id}/members`: Invite or add player to roster.

---

## 4. Tournaments Endpoints

- `GET /tournaments`: List tournaments (Upcoming, Ongoing, Completed).
- `GET /tournaments/{id}`: Detailed view with fixtures, standings, teams, sponsors.
- `POST /tournaments`: Create tournament (Knockout, Round Robin, Group Stage, League).
- `POST /tournaments/{id}/register`: Register a team into the tournament.
- `POST /tournaments/{id}/fixtures`: Auto-generate match fixtures.
- `PUT /tournaments/fixtures/{id}/score`: Record fixture score.

---

## 5. Live Sports & Streaming (Watch Section)

- `GET /streams`: List active, upcoming, and replays with YouTube video IDs.
- `GET /streams/{id}`: Stream view with live score overlay and comments.
- `PUT /streams/{id}/score`: Live score overlay updates.

---

## 6. Sports Facilities & OpenStreetMap

- `GET /facilities`: Directory of facilities with lat/lng coordinates and amenities.
- `GET /facilities/{id}`: Facility photos, hourly rate, reviews, owner details.
- `POST /facilities/{id}/book`: Submit booking inquiry / reservation request.

---

## 7. Sports Marketplace

- `GET /marketplace?category={products|services|opportunities}&city={city}`
- `POST /marketplace`: Add equipment, coaching service, or trials opportunity.
- `POST /marketplace/{id}/inquire`: Send inquiry to seller.

---

## 8. Social Community Feed

- `GET /posts`: Filtered by city and sport.
- `POST /posts`: Create post with image/video.
- `POST /posts/{id}/like`: Toggle like / reaction.
- `POST /posts/{id}/comments`: Post comment.

---

## 9. Pathways

The athlete file is read against scholarships, university places, sponsorships, brand work, and trials. The assessment fee is PKR 4,500. A receipt is stored before an advisor can answer.

- `GET /pathways`: Board, partners, the caller’s requests, and their receipts. Advisors see every request.
- `POST /pathways`: An advisor or partner posts a place. A new partner name is saved with their account.
- `POST /pathways/requests`: Open an assessment. Body includes `note` and the athlete `file`. Status is `awaiting_payment`.
- `POST /pathways/requests/{id}/pay`: Record the fee and return a receipt reference. Status becomes `paid`.
- `POST /pathways/requests/{id}/shortlist`: An advisor returns up to three pathway ids and a note. Status becomes `answered`.

---

## 10. Dashboards & System Admin

- `GET /dashboard/summary`: Role-adaptive dashboard for active user.
- `GET /dashboard/organization/{role}`: Dedicated manager/organizer/facility/business view.
- `GET /admin/analytics`: Platform KPIs, user distribution, match charts.
- `GET /admin/users`: User management table.
- `PUT /admin/users/{id}/status`: Suspend or activate user.
- `GET /admin/reports`: Content moderation queue.
