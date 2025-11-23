# Database Setup Script for Lost & Found Application

echo "Lost & Found Database Setup"
echo "============================"
echo ""

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
  echo "ERROR: MySQL is not installed. Please install MySQL first."
  exit 1
fi

# Read MySQL credentials
echo "Enter MySQL credentials:"
read -p "MySQL Host (default: localhost): " MYSQL_HOST
MYSQL_HOST=${MYSQL_HOST:-localhost}

read -p "MySQL User (default: root): " MYSQL_USER
MYSQL_USER=${MYSQL_USER:-root}

read -sp "MySQL Password: " MYSQL_PASSWORD
echo ""

# Create database and tables
echo "Creating database and tables..."
mysql -h "$MYSQL_HOST" -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" < scripts/01-init-database.sql

if [ $? -eq 0 ]; then
  echo "Database setup completed successfully!"
  echo ""
  echo "Update your .env.local with these credentials:"
  echo "MYSQL_HOST=$MYSQL_HOST"
  echo "MYSQL_USER=$MYSQL_USER"
  echo "MYSQL_PASSWORD=$MYSQL_PASSWORD"
  echo "MYSQL_DATABASE=lost_and_found"
else
  echo "ERROR: Failed to create database. Please check your MySQL credentials."
  exit 1
fi
