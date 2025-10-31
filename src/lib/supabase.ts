import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  username: string;
  avatar_url: string;
  wallet_balance: number;
  bio: string;
  total_bets: number;
  total_wins: number;
  win_rate: number;
  created_at: string;
  updated_at: string;
};

export type Reel = {
  id: string;
  creator_id: string;
  sport_name: string;
  event_title: string;
  video_url: string;
  thumbnail_url: string;
  betting_market: string;
  odds: number;
  is_live: boolean;
  event_time: string;
  likes_count: number;
  comments_count: number;
  reposts_count: number;
  is_featured: boolean;
  is_trending: boolean;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
};

export type Bet = {
  id: string;
  user_id: string;
  reel_id: string;
  stake_amount: number;
  odds: number;
  potential_return: number;
  status: 'pending' | 'won' | 'lost';
  settled_at: string | null;
  created_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  type: string;
  content: string;
  reference_id: string | null;
  is_read: boolean;
  created_at: string;
};
