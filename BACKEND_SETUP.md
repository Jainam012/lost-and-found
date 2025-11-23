# Lost & Found Backend Setup Guide

## Prerequisites
- Node.js 18+ installed
- MySQL Server installed and running
- npm or yarn package manager

## Installation Steps

### 1. Database Setup
MySQL must be installed and running on your system.

**Create the database and tables:**
\`\`\`bash
mysql -u root -p < scripts/01-init-database.sql
\`\`\`

Replace `root` with your MySQL username if different.

### 2. Environment Variables
Create a `.env.local` file in the project root:

\`\`\`env
# MySQL Database Connection
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=lost_and_found
\`\`\`

Update these values based on your MySQL configuration.

### 3. Install Dependencies
\`\`\`bash
npm install mysql2
\`\`\`

### 4. Run the Application
\`\`\`bash
npm run dev
\`\`\`

The application will start at http://localhost:3000

## API Endpoints

### Items
- `GET /api/items` - Get all items
- `GET /api/items?type=lost` - Filter by type (lost/found)
- `POST /api/items` - Report new item
- `GET /api/items/[id]` - Get item details
- `PUT /api/items/[id]` - Update item status
- `DELETE /api/items/[id]` - Delete item

### Search & Filter
- `GET /api/items/search?q=watch&type=lost&category=Electronics&location=Mall`
- `GET /api/items/categories` - Get available categories

### Messages
- `GET /api/messages?recipient_id=1` - Get user's messages
- `POST /api/messages` - Send message about item
- `GET /api/messages/[id]` - Get message details

## Database Schema

### Users Table
- Stores user contact information for item reporters

### Items Table
- Stores lost and found items with details
- Supports filtering by type, category, location, and date
- Tracks item status (open, resolved, archived)

### Messages Table
- Stores communication between users about items
- Tracks message read status
- Links sender, recipient, and item

## Features Implemented
✓ Report lost/found items
✓ Browse and search items
✓ Advanced filtering by type, category, location
✓ Contact messaging system
✓ User management
✓ Item status tracking

## Testing

### Test Report Item
\`\`\`bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "item_name": "Blue Backpack",
    "description": "Found at central park",
    "category": "Bags",
    "item_type": "found",
    "location": "Central Park",
    "report_date": "2024-12-12",
    "email": "user@example.com",
    "name": "John Doe"
  }'
\`\`\`

### Test Search
\`\`\`bash
curl "http://localhost:3000/api/items/search?q=backpack&type=found"
\`\`\`

## Troubleshooting

### MySQL Connection Error
- Verify MySQL is running: `mysql -u root -p -e "SELECT 1"`
- Check credentials in .env.local
- Ensure database user has proper permissions

### Database Not Found
- Run the init script: `mysql -u root -p < scripts/01-init-database.sql`
- Verify the script executed successfully

### Port Already in Use
- Change port in next.config.mjs or kill existing process
\`\`\`bash
lsof -i :3000  # Find process on port 3000
kill -9 <PID>   # Kill the process
\`\`\`

## Next Steps
- Deploy to Vercel with MySQL connection
- Add authentication for user accounts
- Implement email notifications
- Add image upload functionality
- Create admin dashboard for moderation
\`\`\`

```env.local file=".env.local"
# MySQL Database Configuration
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=lost_and_found

# Application URL (for development)
NEXT_PUBLIC_API_URL=http://localhost:3000
