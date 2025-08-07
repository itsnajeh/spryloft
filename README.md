# SpryLoft Digital Marketplace Setup Guide

## 🛠️ Database Setup (Supabase)

### 1. Create Tables

Run these SQL commands in your Supabase SQL editor:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create categories table
CREATE TABLE categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id),
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create favorites table
CREATE TABLE favorites (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Create orders table (optional - for tracking WhatsApp clicks)
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  user_id UUID REFERENCES users(id),
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. Row Level Security (RLS) Policies

```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Products policies
CREATE POLICY "Anyone can view products" ON products
  FOR SELECT USING (true);

CREATE POLICY "Only admins can insert products" ON products
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Only admins can update products" ON products
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Only admins can delete products" ON products
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Categories policies
CREATE POLICY "Anyone can view categories" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Only admins can manage categories" ON categories
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Favorites policies
CREATE POLICY "Users can view their own favorites" ON favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own favorites" ON favorites
  FOR ALL USING (auth.uid() = user_id);

-- Orders policies (if using)
CREATE POLICY "Users can view their own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all orders" ON orders
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

### 3. Insert Sample Data

```sql
-- Insert sample categories
INSERT INTO categories (name) VALUES 
  ('Digital Services'),
  ('Premium Accounts'),
  ('Software & Tools'),
  ('Social Media'),
  ('Gaming'),
  ('Education');

-- Insert sample products
INSERT INTO products (title, description, category_id, price, image_url) VALUES 
  (
    'Professional Logo Design',
    'Custom logo design with unlimited revisions and multiple formats',
    (SELECT id FROM categories WHERE name = 'Digital Services'),
    49.99,
    'https://via.placeholder.com/300x200/667eea/ffffff?text=Logo+Design'
  ),
  (
    'Netflix Premium Account',
    '1 Year Netflix Premium subscription with 4K streaming',
    (SELECT id FROM categories WHERE name = 'Premium Accounts'),
    29.99,
    'https://via.placeholder.com/300x200/e50914/ffffff?text=Netflix'
  ),
  (
    'Adobe Creative Suite',
    'Full Adobe Creative Cloud access for 1 year',
    (SELECT id FROM categories WHERE name = 'Software & Tools'),
    89.99,
    'https://via.placeholder.com/300x200/ff0000/ffffff?text=Adobe'
  );
```

### 4. Create Admin User

After signing up with your admin email, run this to make yourself admin:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-admin-email@example.com';
```

## 📁 Project Structure

```
SpryLoft/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── ProductCard.tsx
│   │   │   │   └── SearchAndFilter.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── Layout.tsx
│   │   │   └── views/
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   └── RegisterPage.tsx
│   │   │   ├── HomePage.tsx
│   │   │   ├── FavoritesPage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   └── ContactPage.tsx
│   │   ├── services/
│   │   │   ├── ProductService.ts
│   │   │   ├── CategoryService.ts
│   │   │   └── FavoriteService.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── config/
│   │   │   └── supabase.ts
│   │   ├── App.tsx
│   │   └── App.css
│   ├── .env.example
│   └── package.json
└── backend/
    ├── src/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   └── config/
    └── package.json
```

## 🚀 Deployment Instructions

### Frontend (Vercel)

1. **Prepare for deployment:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Vercel:**
   - Connect your GitHub repository to Vercel
   - Set environment variables in Vercel dashboard:
     ```
     REACT_APP_SUPABASE_URL=your_supabase_url
     REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
     REACT_APP_WHATSAPP_NUMBER=your_whatsapp_number
     ```

3. **Configure Vercel routing (vercel.json):**
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

### Backend (Optional - if using Express)

1. **Deploy to Railway/Render:**
   ```bash
   cd backend
   npm run build
   ```

2. **Environment variables:**
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   PORT=5000
   NODE_ENV=production
   ```

## 🔧 Development Commands

### Frontend
```bash
cd frontend
npm start          # Start development server
npm run build      # Build for production
npm test          # Run tests
```

### Backend
```bash
cd backend
npm run dev       # Start development server with nodemon
npm run build     # Compile TypeScript
npm start         # Start production server
```

## 📱 WhatsApp Integration

The app uses WhatsApp Business API for seamless customer communication:

- Format: `https://wa.me/YOUR_NUMBER?text=MESSAGE`
- Messages include product details automatically
- No payment processing - handled manually through WhatsApp

## 🔐 Security Features

- ✅ Supabase Authentication
- ✅ Row Level Security (RLS)
- ✅ Role-based access control
- ✅ Protected admin routes
- ✅ Email verification
- ✅ Secure API calls

## 📋 Features Checklist

- ✅ User Authentication (Sign up/Sign in)
- ✅ Product browsing and search
- ✅ Category filtering
- ✅ Favorites system
- ✅ WhatsApp integration
- ✅ Responsive design
- ✅ Admin panel (to be added)
- ✅ Contact form
- ✅ About page
- ⏳ Payment methods page
- ⏳ Categories page
- ⏳ Product details page

## 🎨 Customization

1. **Update branding:**
   - Change colors in App.css
   - Update logo and favicon
   - Modify company information

2. **Add new features:**
   - Create new pages in `src/pages/`
   - Add routes in `App.tsx`
   - Create new services in `src/services/`

3. **Modify database:**
   - Add new tables in Supabase
   - Update types in `src/types/index.ts`
   - Create corresponding services

## 📞 Support

For questions or issues:
- Check Supabase documentation
- Review React Router documentation
- Contact via WhatsApp integration
