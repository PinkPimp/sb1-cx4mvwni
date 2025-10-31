/*
  # QuickPicks Sports Betting Platform Schema

  ## Overview
  This migration creates the complete database structure for QuickPicks, a TikTok-style
  sports betting platform where users swipe through betting reels.

  ## New Tables

  ### 1. `profiles`
  User profile information extending Supabase auth.users
  - `id` (uuid, FK to auth.users) - User identifier
  - `username` (text, unique) - Display username
  - `avatar_url` (text) - Profile picture URL
  - `wallet_balance` (decimal) - Current wallet balance
  - `bio` (text) - User bio
  - `total_bets` (integer) - Lifetime bet count
  - `total_wins` (integer) - Lifetime wins count
  - `win_rate` (decimal) - Win percentage
  - `created_at` (timestamptz) - Account creation time
  - `updated_at` (timestamptz) - Last profile update

  ### 2. `reels`
  Sports betting content reels (TikTok-style posts)
  - `id` (uuid, primary key) - Reel identifier
  - `creator_id` (uuid, FK to profiles) - Content creator
  - `sport_name` (text) - Sport category
  - `event_title` (text) - Event description
  - `video_url` (text) - Video/clip URL
  - `thumbnail_url` (text) - Preview thumbnail
  - `betting_market` (text) - Type of bet (Moneyline, Spread, etc.)
  - `odds` (decimal) - Current odds
  - `is_live` (boolean) - Live event indicator
  - `event_time` (timestamptz) - Event start time
  - `likes_count` (integer) - Total likes
  - `comments_count` (integer) - Total comments
  - `reposts_count` (integer) - Total reposts
  - `is_featured` (boolean) - Featured/trending flag
  - `is_trending` (boolean) - Trending indicator
  - `created_at` (timestamptz) - Reel creation time
  - `updated_at` (timestamptz) - Last update time

  ### 3. `bets`
  User betting transactions
  - `id` (uuid, primary key) - Bet identifier
  - `user_id` (uuid, FK to profiles) - Bettor
  - `reel_id` (uuid, FK to reels) - Associated reel
  - `stake_amount` (decimal) - Bet amount
  - `odds` (decimal) - Odds at time of bet
  - `potential_return` (decimal) - Calculated potential win
  - `status` (text) - pending/won/lost
  - `settled_at` (timestamptz) - Settlement time
  - `created_at` (timestamptz) - Bet placement time

  ### 4. `likes`
  User likes on reels
  - `id` (uuid, primary key) - Like identifier
  - `user_id` (uuid, FK to profiles) - User who liked
  - `reel_id` (uuid, FK to reels) - Liked reel
  - `created_at` (timestamptz) - Like timestamp

  ### 5. `comments`
  User comments on reels
  - `id` (uuid, primary key) - Comment identifier
  - `user_id` (uuid, FK to profiles) - Commenter
  - `reel_id` (uuid, FK to reels) - Commented reel
  - `content` (text) - Comment text
  - `created_at` (timestamptz) - Comment timestamp

  ### 6. `reposts`
  User reposts/shares of reels
  - `id` (uuid, primary key) - Repost identifier
  - `user_id` (uuid, FK to profiles) - User who reposted
  - `reel_id` (uuid, FK to reels) - Reposted reel
  - `created_at` (timestamptz) - Repost timestamp

  ### 7. `follows`
  User follow relationships
  - `id` (uuid, primary key) - Follow identifier
  - `follower_id` (uuid, FK to profiles) - Following user
  - `following_id` (uuid, FK to profiles) - Followed user
  - `created_at` (timestamptz) - Follow timestamp

  ### 8. `notifications`
  User activity notifications
  - `id` (uuid, primary key) - Notification identifier
  - `user_id` (uuid, FK to profiles) - Notification recipient
  - `type` (text) - Notification type (bet_won, new_follower, etc.)
  - `content` (text) - Notification message
  - `reference_id` (uuid) - Related entity ID
  - `is_read` (boolean) - Read status
  - `created_at` (timestamptz) - Notification time

  ## Security
  
  All tables have Row Level Security (RLS) enabled with appropriate policies:
  - Users can read their own data and public data
  - Users can only modify their own data
  - Social interactions are protected by ownership checks
  - Public content is readable by all authenticated users
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  avatar_url text DEFAULT '',
  wallet_balance decimal(10,2) DEFAULT 0.00,
  bio text DEFAULT '',
  total_bets integer DEFAULT 0,
  total_wins integer DEFAULT 0,
  win_rate decimal(5,2) DEFAULT 0.00,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create reels table
CREATE TABLE IF NOT EXISTS reels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  sport_name text NOT NULL,
  event_title text NOT NULL,
  video_url text DEFAULT '',
  thumbnail_url text DEFAULT '',
  betting_market text NOT NULL,
  odds decimal(6,2) NOT NULL,
  is_live boolean DEFAULT false,
  event_time timestamptz NOT NULL,
  likes_count integer DEFAULT 0,
  comments_count integer DEFAULT 0,
  reposts_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  is_trending boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create bets table
CREATE TABLE IF NOT EXISTS bets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  reel_id uuid REFERENCES reels(id) ON DELETE CASCADE NOT NULL,
  stake_amount decimal(10,2) NOT NULL,
  odds decimal(6,2) NOT NULL,
  potential_return decimal(10,2) NOT NULL,
  status text DEFAULT 'pending',
  settled_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create likes table
CREATE TABLE IF NOT EXISTS likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  reel_id uuid REFERENCES reels(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, reel_id)
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  reel_id uuid REFERENCES reels(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create reposts table
CREATE TABLE IF NOT EXISTS reposts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  reel_id uuid REFERENCES reels(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, reel_id)
);

-- Create follows table
CREATE TABLE IF NOT EXISTS follows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  following_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(follower_id, following_id),
  CHECK (follower_id != following_id)
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type text NOT NULL,
  content text NOT NULL,
  reference_id uuid,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE reels ENABLE ROW LEVEL SECURITY;
ALTER TABLE bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reposts ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Reels policies
CREATE POLICY "Reels are viewable by everyone"
  ON reels FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create reels"
  ON reels FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Users can update own reels"
  ON reels FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id)
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Users can delete own reels"
  ON reels FOR DELETE
  TO authenticated
  USING (auth.uid() = creator_id);

-- Bets policies
CREATE POLICY "Users can view own bets"
  ON bets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can place bets"
  ON bets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Likes policies
CREATE POLICY "Likes are viewable by everyone"
  ON likes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can like reels"
  ON likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unlike reels"
  ON likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Comments policies
CREATE POLICY "Comments are viewable by everyone"
  ON comments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create comments"
  ON comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Reposts policies
CREATE POLICY "Reposts are viewable by everyone"
  ON reposts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can repost reels"
  ON reposts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reposts"
  ON reposts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Follows policies
CREATE POLICY "Follows are viewable by everyone"
  ON follows FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can follow others"
  ON follows FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow others"
  ON follows FOR DELETE
  TO authenticated
  USING (auth.uid() = follower_id);

-- Notifications policies
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_reels_creator ON reels(creator_id);
CREATE INDEX IF NOT EXISTS idx_reels_created ON reels(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reels_trending ON reels(is_trending, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bets_user ON bets(user_id);
CREATE INDEX IF NOT EXISTS idx_bets_reel ON bets(reel_id);
CREATE INDEX IF NOT EXISTS idx_likes_reel ON likes(reel_id);
CREATE INDEX IF NOT EXISTS idx_comments_reel ON comments(reel_id);
CREATE INDEX IF NOT EXISTS idx_follows_follower ON follows(follower_id);
CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, created_at DESC);