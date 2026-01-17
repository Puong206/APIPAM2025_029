# RailSensus Backend API

Backend server untuk aplikasi RailSensus - Platform crowdsourcing untuk sensus lokomotif kereta api.

## 🚀 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Token)
- **Password Hashing**: bcryptjs

## 📁 Project Structure

```
backend/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/          # Database models (raw SQL)
├── routes/          # API routes
├── database/        # SQL schema
├── server.js        # Entry point
└── package.json
```

## ⚙️ Installation

1. **Clone dan masuk ke direktori backend**:
```bash
cd backend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Setup database**:
- Buka phpMyAdmin
- Import file `database/schema.sql`
- Database `railsensus_db` akan otomatis dibuat

4. **Configure environment**:
- Copy `.env` dan sesuaikan dengan konfigurasi MySQL Anda:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=railsensus_db
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=24h
```

## 🏃 Running the Server

### Development mode:
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get user profile (Protected)

### Locomotives
- `GET /api/lokomotif` - Get all locomotives
- `GET /api/lokomotif/search?q=query` - Search locomotives
- `GET /api/lokomotif/statistics` - Get statistics
- `GET /api/lokomotif/:id` - Get locomotive by ID
- `POST /api/lokomotif` - Create locomotive (Admin only)
- `PUT /api/lokomotif/:id` - Update locomotive (Admin only)
- `DELETE /api/lokomotif/:id` - Delete locomotive (Admin only)

### Sensus
- `GET /api/sensus` - Get all sensus (with pagination)
- `GET /api/sensus/:id` - Get sensus by ID
- `GET /api/sensus/my/sensus` - Get my sensus (Protected)
- `POST /api/sensus` - Create sensus (Protected)
- `PUT /api/sensus/:id` - Update sensus (Protected, owner only)
- `DELETE /api/sensus/:id` - Delete sensus (Protected, owner only)
- `POST /api/sensus/:id/vote` - Vote on sensus (Protected)
- `DELETE /api/sensus/:id/vote` - Remove vote (Protected)

## 🔐 Authentication

Untuk endpoint yang protected, sertakan token JWT di header:
```
x-access-token: your-jwt-token-here
```

## 👤 Default Admin Account

```
Email: admin@railsensus.com
Password: admin123
```

## 📝 Sample API Calls

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "trainspotter",
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@railsensus.com",
    "password": "admin123"
  }'
```

### Create Locomotive (Admin)
```bash
curl -X POST http://localhost:3000/api/lokomotif \
  -H "Content-Type: application/json" \
  -H "x-access-token: YOUR_TOKEN" \
  -d '{
    "nomor_seri": "CC 205 01 01",
    "tipe_model": "CC",
    "seri_model": "205",
    "dipo_induk": "BD",
    "livery": "Bandung Raya",
    "status": "Active"
  }'
```

### Create Sensus
```bash
curl -X POST http://localhost:3000/api/sensus \
  -H "Content-Type: application/json" \
  -H "x-access-token: YOUR_TOKEN" \
  -d '{
    "loko_id": 1,
    "ka_id": 2,
    "lokasi": "Stasiun Gambir"
  }'
```

### Vote on Sensus
```bash
curl -X POST http://localhost:3000/api/sensus/1/vote \
  -H "Content-Type: application/json" \
  -H "x-access-token: YOUR_TOKEN" \
  -d '{
    "tipe_vote": "Valid"
  }'
```

## 🗄️ Database Schema

### Tables:
- **users**: User accounts dan roles
- **lokomotif**: Data lokomotif
- **kereta**: Data kereta api
- **sensus**: Census entries
- **votes**: Voting system

Detail schema ada di `database/schema.sql`

## 🛠️ Development

### Dependencies
- `express` - Web framework
- `mysql2` - MySQL driver
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - CORS middleware
- `dotenv` - Environment variables

### Dev Dependencies
- `nodemon` - Auto-restart server

## 📄 License

ISC
