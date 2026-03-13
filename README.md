# Book Management Application

A full-stack book management application built with Next.js (frontend), NestJS (backend), and PostgreSQL (database), containerized and ready for Kubernetes deployment.

## Architecture

- **Frontend**: Next.js 15 with TypeScript, Tailwind CSS
- **Backend**: NestJS with TypeORM, PostgreSQL
- **Database**: PostgreSQL 15
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Kubernetes

## Features

- 📚 Full CRUD operations for books
- 🔍 Search and filter books
- 🎨 Modern, responsive UI with Tailwind CSS
- 🐳 Docker containerization
- ☸️ Kubernetes deployment manifests
- 🔒 Input validation and error handling

## Project Structure

```
book-management-app/
├── frontend/          # Next.js application
├── backend/           # NestJS application
├── k8s/              # Kubernetes manifests
├── database/         # Database configuration (placeholder)
├── docker-compose.yml # Local development setup
└── README.md         # This file
```

## API Endpoints

### Books
- `GET /books` - Get all books
- `GET /books/:id` - Get book by ID
- `POST /books` - Create new book
- `PATCH /books/:id` - Update book
- `DELETE /books/:id` - Delete book

### Book Schema
```json
{
  "id": "number",
  "title": "string (required)",
  "author": "string (required)",
  "publishedYear": "number (optional)",
  "genre": "string (optional)",
  "description": "string (optional)"
}
```

## Local Development

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (optional, for development without Docker)

### Quick Start with Docker Compose

1. Clone the repository
```bash
git clone <repository-url>
cd book-management-app
```

2. Start all services
```bash
docker-compose up --build
```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Database: localhost:5432

### Development without Docker

1. Start PostgreSQL (using Docker or local installation)
```bash
docker run --name postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=bookdb -p 5432:5432 -d postgres:15-alpine
```

2. Install backend dependencies and start
```bash
cd backend
npm install
npm run start:dev
```

3. Install frontend dependencies and start
```bash
cd ../frontend
npm install
npm run dev
```

## Kubernetes Deployment

### Prerequisites
- Kubernetes cluster (Minikube, Docker Desktop, or cloud provider)
- kubectl configured

### Deploy to Kubernetes

1. Build and push Docker images (replace with your registry)
```bash
# Build backend image
cd backend
docker build -t your-registry/book-management-backend:latest .
docker push your-registry/book-management-backend:latest

# Build frontend image
cd ../frontend
docker build -t your-registry/book-management-frontend:latest .
docker push your-registry/book-management-frontend:latest
```

2. Update image references in Kubernetes manifests
```bash
# Edit k8s/backend-deployment.yaml and k8s/frontend-deployment.yaml
# Replace 'book-management-backend:latest' and 'book-management-frontend:latest'
# with your registry URLs
```

3. Create the namespace and apply Kubernetes manifests
```bash
kubectl apply -f k8s/
```

**Note**: All resources will be deployed to the `bookmanagement` namespace as defined in the YAML files.

4. Wait for pods to be ready
```bash
kubectl get pods
kubectl get services
```

5. Access the application:
   - Get the external IP: `kubectl get services frontend-service`
   - Access via LoadBalancer IP on port 3000

### Clean up Kubernetes resources
```bash
kubectl delete -f k8s/
```

## Environment Variables

### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=bookdb
FRONTEND_URL=http://localhost:3000
PORT=3001
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Development Scripts

### Backend
```bash
npm run start:dev      # Development mode with hot reload
npm run build         # Build for production
npm run start:prod    # Production mode
npm run test         # Run tests
npm run lint         # Run linter
```

### Frontend
```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Production server
npm run lint         # Run linter
```

## Docker Commands

### Build images
```bash
# Backend
docker build -t book-management-backend ./backend

# Frontend
docker build -t book-management-frontend ./frontend
```

### Run containers locally
```bash
# Start PostgreSQL
docker run --name postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=bookdb -p 5432:5432 -d postgres:15-alpine

# Start backend
docker run -p 3001:3001 --env-file backend/.env book-management-backend

# Start frontend
docker run -p 3000:3000 -e NEXT_PUBLIC_API_URL=http://localhost:3001 book-management-frontend
```

## Database Initialization

The application includes automatic database table creation through init SQL scripts. The database tables are created automatically when you run the application using either Docker Compose or Kubernetes.

### Init SQL Script

The `database/init.sql` file contains the database schema and initial setup:

```sql
-- Create books table
CREATE TABLE IF NOT EXISTS book (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    "publishedYear" INTEGER,
    genre VARCHAR(255),
    description TEXT
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_book_title ON book (title);
CREATE INDEX IF NOT EXISTS idx_book_author ON book (author);
CREATE INDEX IF NOT EXISTS idx_book_genre ON book (genre);
```

### Docker Compose

When using `docker-compose up --build`, the init script is automatically executed during PostgreSQL container initialization, ensuring tables are created before the application starts.

### Kubernetes

For Kubernetes deployments, the init script is stored in a ConfigMap (`k8s/init-sql-configmap.yaml`) and executed by an init container in the PostgreSQL deployment, guaranteeing database schema is ready before the main application containers start.

### Manual Database Setup

If you prefer manual database setup or are using a different PostgreSQL instance:

1. Connect to your PostgreSQL database
2. Run the contents of `database/init.sql`
3. Start your application normally

The application uses TypeORM with `synchronize: true` for development, which will also create tables automatically if they don't exist. However, the init scripts provide explicit control and better production practices.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
