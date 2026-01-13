# Supabase Setup Guide

This guide explains how to set up the Supabase backend for the Training Content Authoring System.

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Enter project details:
   - Name: `training-authoring`
   - Database Password: (save this securely)
   - Region: Choose closest to your users
4. Wait for project to be created

## 2. Get API Keys

1. Go to Project Settings → API
2. Copy these values to your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL` - Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY` - service_role key (keep secret!)

## 3. Run Migrations

### Option A: Using Supabase Dashboard

1. Go to SQL Editor in your Supabase dashboard
2. Run each migration file in order:
   - `001_initial_schema.sql` - Creates all tables
   - `002_rls_policies.sql` - Sets up Row Level Security
   - `003_auth_trigger.sql` - Auto-creates user profiles

### Option B: Using Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref <your-project-ref>

# Run migrations
supabase db push
```

## 4. Configure Authentication

### Enable Email Auth (Default)
Email/Password auth is enabled by default.

### Configure OAuth Providers

#### Google OAuth
1. Go to Authentication → Providers → Google
2. Enable Google provider
3. Create OAuth credentials in [Google Cloud Console](https://console.cloud.google.com):
   - Create OAuth 2.0 Client ID (Web application)
   - Authorized redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`
4. Enter Client ID and Client Secret in Supabase

#### GitHub OAuth
1. Go to Authentication → Providers → GitHub
2. Enable GitHub provider
3. Create OAuth App in [GitHub Settings](https://github.com/settings/developers):
   - Authorization callback URL: `https://<project-ref>.supabase.co/auth/v1/callback`
4. Enter Client ID and Client Secret in Supabase

### Configure Redirect URLs
1. Go to Authentication → URL Configuration
2. Add your app URLs:
   - Site URL: `http://localhost:3000` (dev) or your production URL
   - Redirect URLs: `http://localhost:3000/**`

## 5. Storage Setup (Optional)

For file uploads (documents, images):

1. Go to Storage
2. Create a new bucket called `training-assets`
3. Set policies for authenticated uploads

```sql
-- Allow authenticated users to upload files
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'training-assets');

-- Allow users to view their own uploads
CREATE POLICY "Users can view own uploads"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'training-assets' AND auth.uid()::text = (storage.foldername(name))[1]);
```

## Database Schema Overview

### Core Tables
- `users` - User profiles (extends auth.users)
- `trainings` - Top-level training containers
- `modules` - Major sections within trainings
- `stickies` - Learning topics within modules
- `tasks` - Individual activities (video, document, assessment)

### Supporting Tables
- `knowledge_sources` - AI context sources (URLs, documents, text)
- `collaborators` - Training sharing and permissions
- `training_versions` - Version history snapshots
- `comments` - Collaboration comments
- `assessment_questions` - Quiz questions for assessment tasks

### Row Level Security
All tables have RLS enabled with policies that ensure:
- Users can only access trainings they own or collaborate on
- Content inherits access from parent training
- Only owners can manage collaborators
- Users own their knowledge sources

## Environment Variables

Create a `.env.local` file in the `training-app` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Never commit these values to version control!
