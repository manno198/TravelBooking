# Supabase Setup Guide for TransportX

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up/Login to your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `transportx`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
6. Click "Create new project"

## Step 2: Get Your Project Credentials

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy the following values:
   - **Project URL** (starts with `https://`)
   - **Anon/Public Key** (starts with `eyJ`)

## Step 3: Configure Environment Variables

Create a `.env.local` file in your project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## Step 4: Set Up Database Tables

1. Go to **SQL Editor** in your Supabase dashboard
2. Run the following SQL commands:

### Create Tables
```sql
-- Create users table extension for profiles
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  wallet_balance DECIMAL(10,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create transport types table
CREATE TABLE IF NOT EXISTS transport_types (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  base_price DECIMAL(8,2) NOT NULL,
  price_per_km DECIMAL(8,2) NOT NULL,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  transport_type_id UUID REFERENCES transport_types(id) NOT NULL,
  pickup_location TEXT NOT NULL,
  dropoff_location TEXT NOT NULL,
  pickup_coordinates POINT,
  dropoff_coordinates POINT,
  distance_km DECIMAL(8,2),
  estimated_price DECIMAL(8,2) NOT NULL,
  actual_price DECIMAL(8,2),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')),
  booking_time TIMESTAMP WITH TIME ZONE NOT NULL,
  pickup_time TIMESTAMP WITH TIME ZONE,
  completion_time TIMESTAMP WITH TIME ZONE,
  driver_id UUID,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) NOT NULL,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  transaction_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create analytics table for tracking
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL,
  user_id UUID REFERENCES profiles(id),
  booking_id UUID REFERENCES bookings(id),
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Enable Row Level Security
```sql
-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view own bookings" ON bookings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create bookings" ON bookings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own payments" ON payments FOR SELECT USING (auth.uid() = user_id);

-- Admin policies
CREATE POLICY "Admins can view all profiles" ON profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can view all bookings" ON bookings FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
```

### Insert Sample Data
```sql
-- Insert transport types
INSERT INTO transport_types (name, description, base_price, price_per_km, icon) VALUES
('Car', 'Private car ride', 5.00, 2.50, 'car'),
('Bus', 'Shared bus service', 2.00, 0.80, 'bus'),
('Shared Ride', 'Carpooling service', 3.00, 1.50, 'users'),
('Delivery', 'Package delivery service', 4.00, 2.00, 'package'),
('Premium', 'Luxury vehicle service', 10.00, 4.00, 'crown'),
('Bike', 'Motorcycle ride', 3.00, 1.80, 'bike');
```

## Step 5: Configure Authentication

1. Go to **Authentication** → **Settings** in your Supabase dashboard
2. Configure the following:
   - **Site URL**: `http://localhost:3000` (for development)
   - **Redirect URLs**: Add `http://localhost:3000/auth/callback`
3. Enable email confirmations if desired

## Step 6: Test the Setup

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Visit http://localhost:3000
3. Try signing up/signing in
4. Check the **Authentication** → **Users** section in Supabase dashboard

## Step 7: Create Admin User (Optional)

1. Sign up normally through your app
2. Go to **SQL Editor** in Supabase dashboard
3. Run this query (replace with your user's email):
   ```sql
   UPDATE profiles 
   SET role = 'admin', wallet_balance = 1000.00 
   WHERE email = 'your-email@example.com';
   ```

## Troubleshooting

### Common Issues:

1. **"Supabase not configured" message**: Check your `.env.local` file
2. **Authentication errors**: Verify redirect URLs in Supabase settings
3. **Database errors**: Ensure all SQL scripts ran successfully
4. **RLS errors**: Check that policies are created correctly

### Verify Setup:

1. Check **Database** → **Tables** in Supabase dashboard
2. Verify all tables exist: `profiles`, `transport_types`, `bookings`, `payments`, `analytics_events`
3. Check **Authentication** → **Users** for sign-ups
4. Test booking functionality in your app

## Next Steps

Once Supabase is configured:
- Real-time features will work automatically
- User authentication will persist
- Booking data will be stored in the database
- Analytics events will be tracked
- Admin dashboard will show real data 