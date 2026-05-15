/**
 * FORMPEAK — Supabase Client
 * ============================================
 * Replace SUPABASE_URL and SUPABASE_ANON_KEY
 * with your actual Supabase project credentials.
 *
 * Get them at: https://supabase.com/dashboard/project/_/settings/api
 * ============================================
 */

// ---- CONFIG (fill these in!) ----
const SUPABASE_URL  = 'https://zsejtfqxiwsxddlanxbg.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzZWp0ZnF4aXdzeGRkbGFueGJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NjM0NzIsImV4cCI6MjA5NDQzOTQ3Mn0.kN4yZcS5goQv1SzRCY8Vw3A9uMZDvCcv9XBeH-et7_0';

// ---- Client Initialization ----
// Aktiviert: Nutzt jetzt die echte Supabase-Bibliothek
const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_ANON);

/* ============================================
   DATABASE SCHEMA REFERENCE
   ============================================

   -- Users (handled by Supabase Auth)
   -- profiles
   CREATE TABLE profiles (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     full_name TEXT,
     company TEXT,
     avatar_url TEXT,
     created_at TIMESTAMPTZ DEFAULT now()
   );

   -- orders
   CREATE TABLE orders (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES profiles(id),
     status TEXT DEFAULT 'draft', -- draft|pending|confirmed|production|shipped|delivered
     total_price NUMERIC(10,2),
     notes TEXT,
     created_at TIMESTAMPTZ DEFAULT now(),
     updated_at TIMESTAMPTZ DEFAULT now()
   );

   -- order_items
   CREATE TABLE order_items (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
     product_type TEXT NOT NULL,  -- football_shirt|basketball_jersey|tshirt|hoodie|...
     view_front JSONB,            -- canvas state JSON
     view_back JSONB,
     view_side JSONB,
     colors JSONB,                -- { body, collar, sleeves, ... }
     sizes JSONB,                 -- { XS:0, S:2, M:5, ... }
     quantity INT DEFAULT 1,
     unit_price NUMERIC(10,2),
     design_preview_url TEXT,
     created_at TIMESTAMPTZ DEFAULT now()
   );

   -- saved_designs
   CREATE TABLE saved_designs (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES profiles(id),
     name TEXT NOT NULL,
     product_type TEXT,
     config JSONB,
     preview_url TEXT,
     created_at TIMESTAMPTZ DEFAULT now()
   );

   -- storage buckets: 'designs', 'uploads', 'previews'
   ============================================ */

window.SupabaseClient = sb;
