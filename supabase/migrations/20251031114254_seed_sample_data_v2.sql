/*
  # Seed Sample Data for QuickPicks

  This migration adds sample data for development and demonstration purposes.

  ## Sample Data Includes:
  - Demo user profiles
  - Sports betting reels across various sports
*/

DO $$
DECLARE
  demo_user_id uuid := 'a0000000-0000-0000-0000-000000000001'::uuid;
  creator_1_id uuid := 'a0000000-0000-0000-0000-000000000002'::uuid;
  creator_2_id uuid := 'a0000000-0000-0000-0000-000000000003'::uuid;
  creator_3_id uuid := 'a0000000-0000-0000-0000-000000000004'::uuid;
BEGIN
  -- Insert demo profiles
  INSERT INTO profiles (id, username, avatar_url, wallet_balance, bio, total_bets, total_wins, win_rate)
  VALUES 
    (demo_user_id, 'sportsfan', '', 500.00, 'Love betting on sports!', 45, 28, 62.22),
    (creator_1_id, 'betmaster', '', 1250.00, 'Expert sports analyst', 120, 85, 70.83),
    (creator_2_id, 'nbaexpert', '', 780.50, 'Basketball betting pro', 67, 42, 62.69),
    (creator_3_id, 'soccerpro', '', 920.00, 'Football fanatic', 89, 58, 65.17)
  ON CONFLICT (id) DO NOTHING;

  -- Insert sample reels
  INSERT INTO reels (creator_id, sport_name, event_title, video_url, thumbnail_url, betting_market, odds, is_live, event_time, likes_count, comments_count, reposts_count, is_featured, is_trending)
  VALUES 
    (creator_1_id, 'Basketball', 'Lakers vs Warriors - NBA Finals', '', 'https://images.pexels.com/photos/1080884/pexels-photo-1080884.jpeg?auto=compress&cs=tinysrgb&w=800', 'Moneyline', 2.15, true, NOW() + INTERVAL '2 hours', 1250, 342, 89, true, true),
    (creator_2_id, 'Football', 'Manchester United vs Chelsea', '', 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800', 'Over/Under 2.5', 1.85, false, NOW() + INTERVAL '5 hours', 892, 156, 67, true, false),
    (creator_3_id, 'Tennis', 'Wimbledon Mens Final', '', 'https://images.pexels.com/photos/1619315/pexels-photo-1619315.jpeg?auto=compress&cs=tinysrgb&w=800', 'Match Winner', 1.95, false, NOW() + INTERVAL '1 day', 654, 98, 45, false, true),
    (creator_1_id, 'Boxing', 'Heavyweight Championship Fight', '', 'https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg?auto=compress&cs=tinysrgb&w=800', 'Round Betting', 3.40, false, NOW() + INTERVAL '3 days', 2103, 567, 234, true, true),
    (creator_2_id, 'Baseball', 'Yankees vs Red Sox - Derby', '', 'https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=800', 'Total Runs Over 8.5', 1.92, true, NOW() + INTERVAL '1 hour', 543, 87, 34, false, false),
    (creator_3_id, 'Soccer', 'Champions League: PSG vs Bayern', '', 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800', 'Both Teams to Score', 1.75, false, NOW() + INTERVAL '8 hours', 1876, 423, 156, false, true),
    (creator_1_id, 'American Football', 'Super Bowl: Chiefs vs Eagles', '', 'https://images.pexels.com/photos/53198/pexels-photo-53198.jpeg?auto=compress&cs=tinysrgb&w=800', 'Point Spread -3.5', 2.05, false, NOW() + INTERVAL '2 days', 3421, 892, 445, true, true),
    (creator_2_id, 'Ice Hockey', 'NHL Playoffs: Penguins vs Bruins', '', 'https://images.pexels.com/photos/88262/pexels-photo-88262.jpeg?auto=compress&cs=tinysrgb&w=800', 'Over/Under 5.5 Goals', 1.88, false, NOW() + INTERVAL '6 hours', 712, 134, 56, false, false),
    (creator_3_id, 'Golf', 'Masters Tournament Final Round', '', 'https://images.pexels.com/photos/1325735/pexels-photo-1325735.jpeg?auto=compress&cs=tinysrgb&w=800', 'Tournament Winner', 4.20, false, NOW() + INTERVAL '12 hours', 1123, 245, 98, false, true),
    (creator_1_id, 'MMA', 'UFC Championship - Main Event', '', 'https://images.pexels.com/photos/163403/box-sport-men-training-163403.jpeg?auto=compress&cs=tinysrgb&w=800', 'Method of Victory', 2.80, false, NOW() + INTERVAL '4 days', 1998, 678, 312, true, false)
  ON CONFLICT DO NOTHING;
END $$;
