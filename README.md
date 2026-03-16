# Nepal Secondary School Website

A comprehensive school management system with full admin capabilities for Nepal Secondary School, Bishrampur Brindaban 02 Rautahat Nepal.

## Features

### Public Website
- **Beautiful Modern Design** with TailwindCSS
- **Responsive Design** for all devices
- **Image Slider** showcasing school photos
- **Course Information** with details and fees
- **Teachers Section** with photos and qualifications
- **Notice Board** with priority-based display
- **Splash Notifications** for urgent notices
- **Events Calendar** with upcoming events
- **Contact Form** with email integration
- **E-Pathshala Integration** linking to Nepal government portal
- **Social Media Integration**

### Admin Panel
- **Secure Authentication** with JWT tokens
- **Dashboard** with overview statistics
- **School Information Management**
- **Course Management** (Add/Edit/Delete)
- **Teacher Management** (Add/Edit/Delete)
- **Notice Management** with priority settings
- **Event Management** with calendar view
- **Contact Message Management**
- **File Upload** capabilities
- **Real-time Updates**

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Multer** for file uploads
- **Bcrypt** for password hashing
- **Nodemailer** for email functionality

### Frontend
- **React** with TypeScript
- **React Router** for navigation
- **TailwindCSS** for styling
- **React Slick** for image slider
- **React Icons** for icons
- **React Toastify** for notifications
- **Axios** for API calls

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd nepal-school
```

### 2. Install Dependencies

#### Backend Dependencies
```bash
npm install
```

#### Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
MONGODB_URI=mongodb://localhost:27017/nepal_school
```

Create a `.env` file in the client directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB
Ensure MongoDB is running on your system:
```bash
# For Windows
net start MongoDB

# For Mac/Linux
sudo systemctl start mongod
```

### 5. Run the Application

#### Development Mode
```bash
# Start both backend and frontend
npm run dev
```

#### Or run separately:
```bash
# Backend
npm run server

# Frontend (in another terminal)
cd client
npm start
```

### 6. Initial Admin Setup
1. Navigate to `http://localhost:3000/admin/login`
2. Click "First time setup?"
3. Create your admin account
4. Login with your credentials

## Usage

### Admin Panel Features
- **Dashboard**: Overview of all data
- **School Info**: Update school details, logo, images
- **Courses**: Add/edit courses with images and details
- **Teachers**: Manage teacher profiles with photos
- **Notices**: Create notices with priority levels and splash options
- **Events**: Manage school events
- **Contacts**: View and manage contact submissions

### Public Website Features
- **Home**: Beautiful landing page with image slider
- **About**: School information and mission/vision
- **Courses**: View available courses
- **Teachers**: Meet the teaching staff
- **Notices**: Latest school notices
- **Events**: Upcoming school events
- **Contact**: Contact form and information
- **E-Pathshala**: Link to government education portal

## File Structure

```
nepal-school/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   └── styles/         # CSS files
│   └── package.json
├── models/                 # MongoDB models
├── routes/                 # Express routes
├── uploads/                # File upload directory
├── server.js              # Express server
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/setup` - Initial admin setup

### Public API
- `GET /api/public/school-info` - Get school information
- `GET /api/public/courses` - Get active courses
- `GET /api/public/teachers` - Get active teachers
- `GET /api/public/notices` - Get active notices
- `GET /api/public/splash-notices` - Get splash notices
- `GET /api/public/events` - Get upcoming events
- `POST /api/public/contact` - Submit contact form

### Admin API (Protected)
- `GET/POST /api/admin/school-info` - Manage school info
- `GET/POST/PUT/DELETE /api/admin/courses` - Manage courses
- `GET/POST/PUT/DELETE /api/admin/teachers` - Manage teachers
- `GET/POST/PUT/DELETE /api/admin/notices` - Manage notices
- `GET/POST/PUT/DELETE /api/admin/events` - Manage events
- `GET/PUT/DELETE /api/admin/contacts` - Manage contacts

## Deployment

### Production Build
```bash
# Build frontend
cd client
npm run build
cd ..

# Start server in production mode
NODE_ENV=production npm start
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-very-secure-secret-key
MONGODB_URI=mongodb://your-production-db-url
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact:
- Email: info@nepalschool.edu.np
- Phone: +977-XX-XXXXXX
- Address: Bishrampur Brindaban 02 Rautahat Nepal

---

**Nepal Secondary School - Quality Education for Bright Future**
# Nepal-Secondary-School
