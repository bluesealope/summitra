-- ==========================================================
-- SUMMITRA — MOUNTAIN & HIKING EXPLORER
-- SUPABASE POSTGRESQL DATABASE SCHEMA & ROW LEVEL SECURITY
-- ==========================================================

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  username text unique,
  avatar_url text,
  bio text,
  home_base text default 'Indonesia',
  blood_type text default 'O+',
  emergency_contact jsonb default '{"name": "", "phone": "", "relation": ""}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. PASSPORT STAMPS TABLE (Mountain Passport)
create table if not exists public.passport_stamps (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  mountain_id text not null,
  mountain_name text not null,
  height_mdpl integer not null,
  hike_date date not null,
  route_taken text not null,
  summit_time text,
  photo_url text,
  notes text,
  rating integer default 5 check (rating >= 1 and rating <= 5),
  status text default 'Verified',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. HIKING PLANS TABLE
create table if not exists public.hiking_plans (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  mountain_id text not null,
  mountain_name text not null,
  target_date date not null,
  duration_days integer default 3,
  team_size integer default 3,
  budget jsonb not null,
  checklist jsonb default '[]'::jsonb,
  status text default 'Planning',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. SMART GEAR CHECKLIST TABLE
create table if not exists public.gear_items (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  category text not null,
  priority text default 'Wajib',
  weight_grams integer default 200,
  is_checked boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. COMMUNITY POSTS TABLE
create table if not exists public.community_posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  user_name text not null,
  user_avatar text,
  user_badge text default 'Explorer',
  mountain_tagged text,
  title text not null,
  content text not null,
  image_url text,
  likes integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. COMMUNITY COMMENTS TABLE
create table if not exists public.community_comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references public.community_posts(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  user_name text not null,
  user_avatar text,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. ACHIEVEMENTS UNLOCKED TABLE
create table if not exists public.user_achievements (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  achievement_code text not null,
  unlocked_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, achievement_code)
);

-- ==========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================================
alter table public.profiles enable row level security;
alter table public.passport_stamps enable row level security;
alter table public.hiking_plans enable row level security;
alter table public.gear_items enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.user_achievements enable row level security;

-- Profiles: Anyone can view, only owner can update
create policy "Public profiles are viewable by everyone" 
  on public.profiles for select using (true);
create policy "Users can insert their own profile" 
  on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" 
  on public.profiles for update using (auth.uid() = id);

-- Passport Stamps: Anyone can view (for verified badges), owner can insert/delete
create policy "Passport stamps are viewable by everyone" 
  on public.passport_stamps for select using (true);
create policy "Users can insert their own passport stamps" 
  on public.passport_stamps for insert with check (auth.uid() = user_id);
create policy "Users can delete their own passport stamps" 
  on public.passport_stamps for delete using (auth.uid() = user_id);

-- Community Posts & Comments: Anyone can read, authenticated can write
create policy "Community posts are viewable by everyone" 
  on public.community_posts for select using (true);
create policy "Authenticated users can create community posts" 
  on public.community_posts for insert with check (auth.role() = 'authenticated');
create policy "Users can update their own posts" 
  on public.community_posts for update using (auth.uid() = user_id);

create policy "Comments are viewable by everyone" 
  on public.community_comments for select using (true);
create policy "Authenticated users can insert comments" 
  on public.community_comments for insert with check (auth.role() = 'authenticated');

-- Trigger auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, username, avatar_url, bio)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Summit Explorer'),
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    'High altitude mountaineer. RISE ABOVE LIMITS.'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
