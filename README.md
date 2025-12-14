# Sweet Shop Management System

A full-stack web application for managing a sweet shop's inventory, built using Test-Driven Development (TDD) principles. This project demonstrates modern web development practices with a Node.js/Express backend, PostgreSQL database, and a React frontend.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [My AI Usage](#my-ai-usage)
- [Contributing](#contributing)
- [License](#license)

## Features

### Backend
- User authentication with JWT tokens
- Role-based access control (Admin/User)
- CRUD operations for sweets
- Inventory management (purchase and restock)
- Search and filter sweets by name, category, and price range
- PostgreSQL database integration

### Frontend
- User registration and login
- Responsive dashboard for viewing sweets
- Search and filter functionality
- Purchase functionality for users
- Admin panel for managing sweets (add, edit, delete, restock)
- Modern UI with card-based layout

### Testing
- Comprehensive test suite using Jest and Supertest
- TDD approach with high test coverage

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Testing**: Jest, Supertest

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS (with potential for CSS frameworks)

### Development Tools
- **Version Control**: Git
- **Package Manager**: npm
- **Linting**: ESLint
- **Testing**: Jest

## Prerequisites

Before running this project, ensure you have the following installed:

- Node.js (v16 or higher)
- npm (comes with Node.js)
- PostgreSQL (v12 or higher)
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd sweet-shop
```

### 2. Backend Setup

```bash
cd sweet-shop-backend
npm install
```

#### Database Configuration

1. Create a PostgreSQL database named `sweetshop`
2. Update the `.env` file with your database credentials:

```env
PORT=3000
DB_NAME=sweetshop
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
JWT_SECRET=your_jwt_secret_key
```

#### Run Database Migrations

```bash
# The Sequelize models will create tables automatically when the app starts
# No manual migration needed
```

### 3. Frontend Setup

```bash
cd ../sweet-shop-frontend
npm install
```

## Running the Application

### Backend

```bash
cd sweet-shop-backend
npm run dev
```

The backend server will start on `http://localhost:3000`

### Frontend

```bash
cd sweet-shop-frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

### Full Application

1. Start the backend server first
2. Start the frontend development server
3. Open `http://localhost:5173` in your browser

## Testing

### Backend Tests

```bash
cd sweet-shop-backend
npm test
```

This will run all Jest tests including unit tests for controllers, services, and integration tests for API endpoints.

### Test Coverage

Run tests with coverage report:

```bash
npm run test -- --coverage
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweets (Protected routes)
- `GET /api/sweets` - Get all sweets
- `POST /api/sweets` - Add new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)
- `GET /api/sweets/search` - Search sweets with query parameters

### Inventory (Protected routes)
- `POST /api/sweets/:id/purchase` - Purchase a sweet
- `POST /api/sweets/:id/restock` - Restock a sweet (Admin only)

## Screenshots

### Login Page
![Login Page](screenshots/login.jpeg)
*User registration and login interface*

### Dashboard
![Dashboard](screenshots/dashboard.jpeg)
*Main dashboard showing available sweets with search functionality*

### Admin Panel
![Admin Panel](screenshots/admin.jpeg)

*Admin interface for managing sweets inventory*

### Add Sweet Form
![Add Sweet](screenshots/add-sweet.jpeg)
*Form for adding new sweets to inventory*

*Note: Screenshots are placeholders. Replace with actual screenshots of your running application.*

## My AI Usage

Throughout the development of this Sweet Shop Management System, I leveraged AI tools to enhance productivity and solve complex problems. Here's a detailed account of my AI usage:

### AI Tools Used
- **Grok (xAI)**: Primary AI assistant for debugging, code review, and implementation guidance
- **GitHub Copilot**: Used for code suggestions and boilerplate generation

### How AI Was Used

1. **Initial Project Setup and Architecture**:
   - Used Grok to brainstorm the overall project structure and API design
   - Generated initial boilerplate code for Express routes and controllers

2. **Debugging and Error Resolution**:
   - Consulted Grok extensively for resolving routing issues in the React frontend
   - Fixed React Router context errors and navigation problems
   - Resolved database connection and authentication middleware issues

3. **Code Quality and Best Practices**:
   - Used AI to review code for security vulnerabilities and performance optimizations
   - Implemented proper error handling and validation based on AI suggestions

4. **Testing Implementation**:
   - Generated test cases and Jest configurations with AI assistance
   - Created comprehensive test suites for API endpoints and services

5. **UI/UX Improvements**:
   - Got suggestions for responsive design and user experience enhancements
   - Implemented card-based layouts and improved form validations

### Impact on Workflow

AI tools significantly accelerated development by:
- Reducing debugging time by providing quick solutions to common issues
- Offering alternative approaches to problems I hadn't considered
- Ensuring adherence to best practices and modern standards
- Helping maintain TDD principles by suggesting test cases

However, all AI-generated code was reviewed, modified, and integrated manually to ensure it met the project requirements and maintained code quality. AI served as a powerful assistant rather than a replacement for human development skills.

### Reflection

Using AI in this project demonstrated how these tools can enhance developer productivity while maintaining the integrity of the development process. The key is to use AI as a collaborative tool, not a crutch, and always validate AI suggestions against project requirements and best practices.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.