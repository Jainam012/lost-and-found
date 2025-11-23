# Lost & Found Platform - Full Stack Application

A modern web application to help people report, search, and reunite with lost and found items in their community.

## Features

### User Features
- **Report Items**: Report lost or found items with detailed information
- **Search & Browse**: Advanced search with filters for type, category, and location
- **Item Details**: View full item information and contact poster
- **Messaging**: Send messages to item reporters about potential matches
- **Contact Information**: Share contact details safely through the platform

### Technical Features
- **MySQL Database**: Robust data storage with proper indexes and relationships
- **RESTful APIs**: Clean API design for all operations
- **Type Safety**: Full TypeScript support
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Dark Theme**: Modern dark UI with shadcn components

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: MySQL with mysql2 driver
- **Icons**: Lucide React

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── items/
│   │   │   ├── route.ts (GET all, POST new)
│   │   │   ├── [id]/route.ts (GET, PUT, DELETE single)
│   │   │   ├── search/route.ts (Search & filter)
│   │   │   └── categories/route.ts (Get categories)
│   │   └── messages/
│   │       ├── route.ts (GET, POST messages)
│   │       └── [id]/route.ts (GET single)
│   ├── page.tsx (Home page)
│   ├── report/page.tsx (Report item)
│   ├── browse/page.tsx (Browse & search)
│   ├── item/[id]/page.tsx (Item details)
│   └── layout.tsx
├── components/
│   ├── ui/ (shadcn components)
│   ├── header.tsx
│   └── footer.tsx
├── lib/
│   ├── db.ts (Database connection)
│   └── types.ts (TypeScript types)
├── scripts/
│   ├── 01-init-database.sql
│   └── setup-db.sh
├── .env.local (Environment variables)
└── BACKEND_SETUP.md (Setup guide)
\`\`\`

## Quick Start

### 1. Prerequisites
- Node.js 18+
- MySQL Server
- npm or yarn

### 2. Setup

Clone the repository and install dependencies:
\`\`\`bash
npm install
\`\`\`

### 3. Database Setup

Create `.env.local` with MySQL credentials:
\`\`\`env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=lost_and_found
\`\`\`

Run database initialization:
\`\`\`bash
mysql -u root -p < scripts/01-init-database.sql
\`\`\`

### 4. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000

## API Documentation

### Items Endpoints

#### Get All Items
\`\`\`
GET /api/items?limit=20&offset=0&type=lost
\`\`\`

#### Get Item by ID
\`\`\`
GET /api/items/[id]
\`\`\`

#### Report New Item
\`\`\`
POST /api/items
Content-Type: application/json

{
  "item_name": "Silver Watch",
  "description": "Lost at downtown mall",
  "category": "Electronics",
  "item_type": "lost",
  "location": "Downtown Mall",
  "report_date": "2024-12-12",
  "photo_url": "https://...",
  "email": "user@example.com",
  "phone": "+1234567890",
  "name": "John Doe"
}
\`\`\`

#### Search Items
\`\`\`
GET /api/items/search?q=watch&type=lost&category=Electronics&location=Mall&limit=20
\`\`\`

#### Update Item Status
\`\`\`
PUT /api/items/[id]
Content-Type: application/json

{
  "status": "resolved"
}
\`\`\`

#### Delete Item
\`\`\`
DELETE /api/items/[id]
\`\`\`

### Messages Endpoints

#### Get Messages for User
\`\`\`
GET /api/messages?recipient_id=1
\`\`\`

#### Send Message
\`\`\`
POST /api/messages
Content-Type: application/json

{
  "item_id": 1,
  "sender_name": "Jane Doe",
  "sender_email": "jane@example.com",
  "sender_phone": "+9876543210",
  "message": "I found your watch!",
  "recipient_email": "john@example.com"
}
\`\`\`

#### Get Message by ID
\`\`\`
GET /api/messages/[id]
\`\`\`

### Categories Endpoint

\`\`\`
GET /api/items/categories
\`\`\`

Returns list of available item categories.

## Database Schema

### Users Table
\`\`\`sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
\`\`\`

### Items Table
\`\`\`sql
CREATE TABLE items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  item_type ENUM('lost', 'found') NOT NULL,
  location VARCHAR(255) NOT NULL,
  report_date DATE NOT NULL,
  photo_url VARCHAR(500),
  status ENUM('open', 'resolved', 'archived') DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
\`\`\`

### Messages Table
\`\`\`sql
CREATE TABLE messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  item_id INT NOT NULL,
  sender_id INT NOT NULL,
  recipient_id INT NOT NULL,
  subject VARCHAR(255),
  message TEXT NOT NULL,
  email_sent VARCHAR(255),
  read_status TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE
);
\`\`\`

## Key Features

### Report Lost/Found Items
- Toggle between Lost and Found
- Select from predefined categories
- Include description and photo
- Specify location and date
- Save contact information

### Browse & Search
- View all items or filter by type
- Search by item name or keywords
- Filter by category and location
- Pagination support

### Item Details
- Full item information
- Poster contact details
- Send message to poster
- Direct email and phone contact

### Messaging System
- Send inquiries about items
- Two-way communication
- Read status tracking
- User profiles attached to messages

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables:
   - MYSQL_HOST
   - MYSQL_USER
   - MYSQL_PASSWORD
   - MYSQL_DATABASE
4. Deploy!

Note: Ensure your MySQL server is accessible from Vercel (use a managed database service recommended).

## Future Enhancements

- User authentication and accounts
- Email notifications
- Image upload to cloud storage
- Admin moderation dashboard
- Map integration for locations
- Social media sharing
- Notification system
- User ratings/reviews

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
