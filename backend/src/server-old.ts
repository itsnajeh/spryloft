import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables FIRST
dotenv.config();

console.log('🔧 Environment variables loaded');
console.log('📊 SUPABASE_URL:', process.env.SUPABASE_URL ? 'Set' : 'Not set');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    message: 'Server is running!', 
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Users routes (simplified and safe)
app.get('/api/users', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: [
        { id: 1, name: 'Test User', email: 'test@example.com', role: 'user' },
        { id: 2, name: 'Admin User', email: 'admin@example.com', role: 'admin' }
      ],
      message: 'Users retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

app.get('/api/users/:id', (req, res) => {
  try {
    const userId = req.params.id;
    if (!userId || isNaN(Number(userId))) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID'
      });
    }

    res.status(200).json({
      success: true,
      data: { 
        id: parseInt(userId), 
        name: `User ${userId}`, 
        email: `user${userId}@example.com`,
        role: 'user'
      },
      message: 'User retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Products routes
app.get('/api/products', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: [
        {
          id: 1,
          title: 'Fortnite Level 100 Account',
          description: 'Fully maxed Fortnite account with rare skins',
          price: 49.99,
          category: 'Gaming',
          image_url: 'https://via.placeholder.com/300x200?text=Fortnite'
        },
        {
          id: 2,
          title: 'Adobe Photoshop License',
          description: 'Lifetime Adobe Photoshop license',
          price: 299.99,
          category: 'Software',
          image_url: 'https://via.placeholder.com/300x200?text=Adobe'
        }
      ],
      message: 'Products retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch products',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Categories routes
app.get('/api/categories', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: [
        { id: 1, name: 'Gaming', description: 'Gaming accounts and items' },
        { id: 2, name: 'Software', description: 'Software licenses' },
        { id: 3, name: 'Education', description: 'Educational content' }
      ],
      message: 'Categories retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Global error handler:', err);
  res.status(500).json({ 
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler for unmatched routes
app.use('*', (req: express.Request, res: express.Response) => {
  res.status(404).json({ 
    success: false,
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: [
      'GET /api/health',
      'GET /api/users',
      'GET /api/users/:id',
      'GET /api/products',
      'GET /api/categories'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log('🚀 SpryLoft Backend Server Started!');
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`👥 Users API: http://localhost:${PORT}/api/users`);
  console.log(`🛍️  Products API: http://localhost:${PORT}/api/products`);
  console.log(`📂 Categories API: http://localhost:${PORT}/api/categories`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;