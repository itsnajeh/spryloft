import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables FIRST
dotenv.config();

console.log('🔧 Starting SpryLoft Backend...');
console.log('📊 Environment check:', {
  SUPABASE_URL: process.env.SUPABASE_URL ? 'Set' : 'Missing',
  PORT: process.env.PORT || 5000
});

const app = express();
const PORT = process.env.PORT || 5000;

// Basic middleware
app.use(cors());
app.use(express.json());

// Simple test route
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    message: 'SpryLoft Backend is running!', 
    status: 'OK',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// Users endpoint (mock data)
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: '1', name: 'Test User', email: 'test@spryloft.com', role: 'user' },
      { id: '2', name: 'Admin User', email: 'admin@spryloft.com', role: 'admin' }
    ],
    message: 'Users retrieved successfully'
  });
});

// Products endpoint (mock data)  
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        title: 'Fortnite Level 100 Account',
        description: 'Fully maxed Fortnite account with rare skins and V-Bucks',
        price: 49.99,
        category_id: '1',
        image_url: 'https://via.placeholder.com/300x200?text=Fortnite',
        created_at: new Date().toISOString()
      },
      {
        id: '2', 
        title: 'Adobe Photoshop License',
        description: 'Genuine Adobe Photoshop license with 1-year support',
        price: 299.99,
        category_id: '2',
        image_url: 'https://via.placeholder.com/300x200?text=Adobe',
        created_at: new Date().toISOString()
      }
    ],
    message: 'Products retrieved successfully'
  });
});

// Categories endpoint (mock data)
app.get('/api/categories', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: '1', name: 'Gaming Accounts' },
      { id: '2', name: 'Software & Tools' },
      { id: '3', name: 'Educational Content' }
    ],
    message: 'Categories retrieved successfully'  
  });
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('❌ Server Error:', err);
  res.status(500).json({ 
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Start server
app.listen(PORT, () => {
  console.log('🚀 SpryLoft Backend Server Started Successfully!');
  console.log(`📡 Server: http://localhost:${PORT}`);
  console.log(`🔍 Health: http://localhost:${PORT}/api/health`);
  console.log('✅ Ready to accept connections');
});

export default app;
