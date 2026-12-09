# KhelHub Platform Architecture & Implementation Guide
**Pakistan's Sports Community & Operating System**
*Play. Connect. Compete. Watch. Grow.*

---

## 1. High-Level System Architecture

```
+-----------------------------------------------------------------------------------+
|                           CLIENT TIER (React.js + Ant Design)                     |
|                                                                                   |
|  [Public Nav]  Home | Discover | Matches | Tournaments | Teams | Watch | Market   |
|  [Auth Nav]    Dashboard | My Matches | My Teams | Messages | Notifications | Me  |
|  [Components]  OpenStreetMap Leaflet | YouTube Live Embed | Multi-Role Switcher   |
+-----------------------------------------------------------------------------------+
                                        |  RESTful JSON (JWT HS256)
                                        v
+-----------------------------------------------------------------------------------+
|                        API GATEWAY & CORS / ROUTING TIER                          |
|  - Rate Limiting                                                                  |
|  - CORS Filter (Access-Control-Allow-Origin, Headers, Methods)                   |
|  - JWT Auth Filter (Signature Validation, Expiry, Role Authorization)             |
+-----------------------------------------------------------------------------------+
                                        |
                                        v
+-----------------------------------------------------------------------------------+
|                      BACKEND CONTROLLERS (PHP CodeIgniter 4)                      |
|                                                                                   |
|  AuthController | MatchController | TeamController | TournamentController         |
|  StreamController | FacilityController | MarketplaceController | PostController   |
|  DashboardController | AdminController                                           |
+-----------------------------------------------------------------------------------+
              |                                            |
              v                                            v
+----------------------------------+       +----------------------------------------+
|       PERSISTENCE TIER           |       |           EXTERNAL INTEGRATIONS        |
|  MySQL 8.0 (InnoDB utf8mb4)      |       |  - OpenStreetMap (Leaflet Tile Server) |
|  31 Normalized Entities          |       |  - Firebase Cloud Messaging (FCM HTTP) |
|  Foreign Key Constraints         |       |  - YouTube Live Player IFrame API      |
|  Transactional Integrity         |       |  - WebSocket Scoring Server (Ratchet)  |
+----------------------------------+       +----------------------------------------+
```

---

## 2. Multi-Role Account Model
Users can hold multiple roles simultaneously under one registered account:
1. **Player**: Match discovery, stats, RSVP, public athlete profile.
2. **Team Manager**: Roster management, squad recruitment, scheduling.
3. **Tournament Organizer**: Tournaments, fixtures, brackets, points table.
4. **Coach**: Private coaching offerings, player evaluations.
5. **Sports Academy**: Academy trial listings, youth development programs.
6. **Facility Owner**: Turf/ground schedules, pricing, booking inquiries.
7. **Content Creator**: Livestreams, highlight clips, sports articles.
8. **Sports Business**: Equipment and gear listings, sponsorship opportunities.
9. **System Administrator**: Platform moderation, user suspension, analytics.

The frontend supports quick switching between active role views without re-authenticating, and the backend validates role authorization on protected endpoints.

---

## 3. Database Normalization & Integrity
- **Engine**: InnoDB with strict foreign key constraints (`ON DELETE CASCADE` or `SET NULL`).
- **UUIDs**: Public entity IDs (`uuid`) protect internal auto-increment IDs against enumeration.
- **Transactions**: Multi-table operations (such as match creation with automatic captain enrollment, or tournament registration) execute inside CodeIgniter database transactions (`$db->transStart()` / `$db->transComplete()`).

---

## 4. Real-Time & Integration Protocols

### OpenStreetMap (OSM)
- Uses Leaflet.js with OpenStreetMap standard tiles (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`).
- Direct latitude/longitude mapping for Pakistani sports venues:
  - Lahore: DHA Sports Complex, Model Town Ground, Gaddafi Stadium vicinity.
  - Karachi: Clifton Coastal Arena, Karachi Gymkhana, National Stadium vicinity.
  - Islamabad: F-6 Multi-Sport Complex, Pakistan Sports Complex.

### YouTube Live Embed Integration
- Match organizers and tournament streamers attach a YouTube Live Video ID or URL.
- Live stream player embeds YouTube's iframe player with an interactive real-time score overlay banner and live viewer chat feed.

### Firebase Cloud Messaging (FCM)
- Mobile & web push notifications for:
  - Match invitation received / accepted.
  - Tournament fixture schedule announcement.
  - Booking status confirmation.
  - Community mention or like.
