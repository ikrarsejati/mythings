-- Create items table
CREATE TABLE IF NOT EXISTS items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  location TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create index for searching
CREATE INDEX IF NOT EXISTS idx_items_name ON items(name);
CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
CREATE INDEX IF NOT EXISTS idx_items_location ON items(location);
CREATE INDEX IF NOT EXISTS idx_items_created_at ON items(created_at DESC);

-- Create full-text search index
CREATE INDEX IF NOT EXISTS idx_items_search ON items
  USING GIN (to_tsvector('english', name || ' ' || COALESCE(description, '') || ' ' || COALESCE(category, '') || ' ' || COALESCE(location, '')));

-- Enable Row Level Security (RLS) - Optional for now, can enable later with auth
-- ALTER TABLE items ENABLE ROW LEVEL SECURITY;

-- Create storage bucket for item photos
-- Run this in Supabase Dashboard > Storage
-- 1. Create a new bucket named 'items'
-- 2. Set it to Public
-- 3. Configure policies if needed

-- Storage policies (run in Supabase SQL Editor if using RLS)
-- INSERT INTO storage.buckets (id, name, public)
-- VALUES ('items', 'items', true)
-- ON CONFLICT (id) DO NOTHING;

-- CREATE POLICY "Public Access"
-- ON storage.objects FOR SELECT
-- USING ( bucket_id = 'items' );

-- CREATE POLICY "Authenticated users can upload"
-- ON storage.objects FOR INSERT
-- WITH CHECK ( bucket_id = 'items' );

-- CREATE POLICY "Users can update own files"
-- ON storage.objects FOR UPDATE
-- USING ( bucket_id = 'items' );

-- CREATE POLICY "Users can delete own files"
-- ON storage.objects FOR DELETE
-- USING ( bucket_id = 'items' );
