# Pakistan Sports Portal

> **Tagline:** Health is wealth.  
> **Headline:** Let's get back to the grounds.  
> **Mission:** Health is wealth. Help people find a match, a team, or an open ground and get back to playing across Pakistan.

---

## 1. Technology Stack Compliance

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite 5) + Ant Design v5 | Modern, responsive, sports-tech web application |
| **Theme** | Limestone (`#F4F0E6`), Turf (`#1F7A45`), Floodlight (`#E39B12`) | Daylight grounds portal for every age |
| **Backend API** | PHP 8 CodeIgniter 4 | High-performance RESTful APIs with JWT authentication |
| **Database** | MySQL 8.0 (InnoDB utf8mb4) | 31 Normalized tables with strict foreign key constraints |
| **Maps** | OpenStreetMap (Leaflet.js) | Interactive ground & turf mapping across Pakistani cities |
| **Streaming** | YouTube Live Embed & Score Overlay | Live grassroots tournament broadcasts & chat stream |
| **Push Notifications** | Firebase Cloud Messaging (FCM) Bridge | Real-time match invites and fixture alerts |
| **Real-time** | WebSockets (Ratchet PHP / Socket.io) | Live score tickers and match chat feeds |

---

## 2. Directory Structure

```
├── backend/                       # PHP CodeIgniter 4 REST API
│   ├── app/
│   │   ├── Config/
│   │   │   └── Routes.php         # Complete RESTful route collection for all 10 modules
│   │   ├── Controllers/Api/       # BaseApiController, Auth, Matches, Teams, Tournaments, etc.
│   │   └── Filters/               # JWTAuthFilter (HS256) & CorsFilter
│   ├── composer.json              # CodeIgniter 4 & Firebase PHP-JWT dependencies
│   └── .env                       # Database, JWT, FCM, and streaming configuration
│
├── database/                      # Normalized MySQL Database
│   ├── schema.sql                 # Complete DDL for 31 tables with foreign keys and indexes
│   └── seeds.sql                  # Realistic sample data for Lahore, Karachi, Islamabad, etc.
│
├── docs/                          # Architecture & Specifications
│   ├── API_SPECIFICATION.md       # OpenAPI / Swagger REST endpoint documentation
│   └── ARCHITECTURE.md            # System architecture, DB ER diagram, and integration specs
│
└── frontend/                      # React.js + Ant Design Application
    ├── src/
    │   ├── api/                   # apiClient.js, mockData.js (pluggable API service layer)
    │   ├── components/            # Navbar, Footer, OpenStreetMap, YouTubeStreamPlayer, Cards
    │   ├── context/               # AuthContext (Multi-role), LocaleContext (EN/UR), NotificationContext
    │   ├── pages/                 # Home, Discover, Matches, Tournaments, Teams, Watch, Community, etc.
    │   └── theme/                 # Ant Design custom theme tokens & brand constants
    ├── package.json
    └── vite.config.js
```

---

## 3. Quick Start: Running the Frontend

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies (already pre-installed)
npm install

# 3. Start development server
npm run dev
```

The frontend will be available at: **`http://localhost:3000`**

### Mock vs Live Backend Toggle
The frontend features a clearly separated API abstraction layer (`frontend/src/api/apiClient.js`).
- By default, it operates in **Standalone Demo Mode** with comprehensive realistic Pakistani sports data covering Lahore, Karachi, Islamabad, Rawalpindi, and Faisalabad.
- To connect to a live CodeIgniter 4 backend, simply set `VITE_USE_MOCK=false` in `frontend/.env`.

---

## 4. Backend: CodeIgniter 4 & MySQL Setup

```bash
# 1. Create MySQL Database
mysql -u root -p -e "CREATE DATABASE khelhub_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 2. Import Schema and Seeds
mysql -u root -p khelhub_db < database/schema.sql
mysql -u root -p khelhub_db < database/seeds.sql

# 3. Configure backend
cd backend
composer install
cp env .env # update database credentials

# 4. Start CodeIgniter 4 local development server
php spark serve --port=8080
```

---

## 5. Supported User Roles & Account Model
Users can hold multiple roles simultaneously and switch between them dynamically in their session:
1. **Player / Athlete**: Match discovery, RSVP, career stats, public athlete profile.
2. **Team Manager**: Roster management, squad recruitment, scheduling.
3. **Tournament Organizer**: Tournaments, fixtures, brackets, points tables.
4. **Coach / Trainer**: 1-on-1 coaching offerings, athlete development.
5. **Sports Academy**: Academy trial listings, youth coaching courses.
6. **Facility Owner**: Turf/ground schedules, pricing (PKR/hr), booking requests.
7. **Content Creator**: Livestreams, highlight clips, sports articles.
8. **Sports Business**: Equipment and gear listings, marketplace inquiries.
9. **System Administrator**: Platform moderation, user suspension, analytics.

---

## 6. Bilingual Support
KhelHub supports instant English and Urdu (اردو) language switching with sports terminology translated natively across UI cards, buttons, and navigation items.
