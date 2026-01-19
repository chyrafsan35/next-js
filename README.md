# NextJS App - Product Management Platform

A modern, full-stack web application built with Next.js 15 that allows users to browse products, manage inventory, and handle user authentication.

## 🚀 Features

### Core Features
- **Landing Page**: Beautiful homepage with 7 distinct sections (Hero, Features, About, Services, Statistics, Testimonials, CTA)
- **Product Catalog**: Browse and view detailed information about products
- **User Authentication**: Mock login system with cookie-based session management
- **Protected Routes**: Add new items functionality restricted to authenticated users
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Toast Notifications**: User feedback for actions and errors

### Pages & Routes
- `/` - Landing page with 7 sections
- `/login` - Authentication page with mock credentials
- `/items` - Public product listing page
- `/items/[id]` - Individual product details page
- `/add-item` - Protected page for adding new products (requires login)

## 🛠️ Technologies Used

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS
- **Backend**: Express.js API server
- **Authentication**: Cookie-based session management
- **Notifications**: React Hot Toast
- **Styling**: Tailwind CSS with custom components
- **HTTP Client**: Fetch API

## 🚀 Live Demo

**Deployed Application**: https://nextjs-app-nine-nu.vercel.app

### Login Credentials
- **Email**: `admin@example.com`
- **Password**: `password123`

## 🚀 Deployment

This application is deployed on Vercel and uses Next.js API routes instead of a separate Express server for production compatibility.

### Deploy Your Own
1. Fork this repository
2. Connect to Vercel
3. Deploy automatically

Or use Vercel CLI:
```bash
npm install -g vercel
vercel --prod
```

## 📋 Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd nextjs-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Local Development: http://localhost:3000
   - Live Demo: https://nextjs-app-nine-nu.vercel.app

## 🔐 Authentication

The application uses a mock authentication system for demonstration purposes.

**Login Credentials:**
- Email: `admin@example.com`
- Password: `password123`

## 📚 API Endpoints

The application uses Next.js API routes:

- `GET /api/items` - Fetch all items
- `GET /api/items/[id]` - Fetch single item by ID
- `POST /api/items` - Add new item (requires authentication)

For local development, you can also run the Express server:
- `npm run server` - Start Express server on port 3001

## 🗂️ Project Structure

```
nextjs-app/
├── src/
│   ├── app/
│   │   ├── add-item/
│   │   │   └── page.js          # Protected add item page
│   │   ├── items/
│   │   │   ├── [id]/
│   │   │   │   └── page.js      # Item details page
│   │   │   └── page.js          # Items listing page
│   │   ├── login/
│   │   │   └── page.js          # Login page
│   │   ├── globals.css          # Global styles
│   │   ├── layout.js            # Root layout
│   │   └── page.js              # Landing page
│   ├── components/
│   │   ├── Footer.js            # Footer component
│   │   └── Navbar.js            # Navigation component
│   └── middleware.js            # Route protection middleware
├── server.js                    # Express API server
├── package.json
└── README.md
```

## 🎨 Landing Page Sections

1. **Hero Section** - Welcome message with call-to-action buttons
2. **Features Section** - Key platform features with icons
3. **About Section** - Platform description with image placeholder
4. **Services Section** - Service offerings grid
5. **Statistics Section** - Platform metrics and numbers
6. **Testimonials Section** - User reviews and feedback
7. **Call-to-Action Section** - Final conversion section

## 🔒 Protected Routes

The `/add-item` route is protected using Next.js middleware. Users must be authenticated (have a valid auth cookie) to access this page. Unauthenticated users are automatically redirected to the login page.

## 🎯 Key Features Explained

### Authentication System
- Mock login with hardcoded credentials
- Cookie-based session management
- Automatic redirect for protected routes
- Dynamic navbar based on authentication state

### Product Management
- View all products in a responsive grid
- Detailed product pages with specifications
- Add new products (authenticated users only)
- Image support with fallback handling

### User Experience
- Loading states for all async operations
- Error handling with user-friendly messages
- Toast notifications for user feedback
- Responsive design for all screen sizes

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables
For production deployment, consider adding:
- `NEXTAUTH_SECRET` - For NextAuth.js (if implementing)
- `API_URL` - Backend API URL
- Database connection strings (if adding persistent storage)

## 🔄 Future Enhancements

- Replace mock authentication with NextAuth.js
- Add database integration (PostgreSQL/MongoDB)
- Implement user registration
- Add product categories and search functionality
- Shopping cart and checkout process
- User profiles and order history
- Admin dashboard for product management

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Error**
   - Ensure the Express server is running on port 3001
   - Check if both servers are running simultaneously

2. **Authentication Issues**
   - Clear browser cookies and try logging in again
   - Verify credentials: admin@example.com / password123

3. **Build Errors**
   - Delete `node_modules` and `.next` folders
   - Run `npm install` again
   - Ensure Node.js version is 18 or higher

## 📝 Scripts

- `npm run dev` - Start Next.js development server
- `npm run server` - Start Express API server
- `npm run dev:all` - Start both servers concurrently
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational purposes and demonstration of Next.js capabilities.