-- SaintVisionAI User Management Schema
-- Run this in your Supabase SQL editor

-- Create users table with plan tracking
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    plan VARCHAR(50) DEFAULT 'free' CHECK (plan IN ('free', 'unlimited')),
    stripe_customer_id VARCHAR(255),
    trial_ends_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '7 days'),
    agent_tokens_used INTEGER DEFAULT 0,
    voice_usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for email lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_stripe_customer ON public.users(stripe_customer_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE
    ON public.users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own data
CREATE POLICY "Users can view own data" ON public.users
    FOR SELECT USING (auth.uid() = id);

-- Policy: Users can update their own data
CREATE POLICY "Users can update own data" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Policy: Allow inserts for authenticated users
CREATE POLICY "Users can insert own data" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Create usage tracking table for detailed analytics (optional)
CREATE TABLE IF NOT EXISTS public.usage_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL, -- 'agent_call', 'voice_usage', 'file_upload', etc.
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_usage_events_user_id ON public.usage_events(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_events_type ON public.usage_events(event_type);
CREATE INDEX IF NOT EXISTS idx_usage_events_created_at ON public.usage_events(created_at);

-- Enable RLS for usage events
ALTER TABLE public.usage_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own usage events" ON public.usage_events
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own usage events" ON public.usage_events
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to check if user has exceeded limits
CREATE OR REPLACE FUNCTION check_user_limits(user_email VARCHAR, event_type VARCHAR)
RETURNS JSONB AS $$
DECLARE
    user_record public.users%ROWTYPE;
    result JSONB;
BEGIN
    -- Get user record
    SELECT * INTO user_record FROM public.users WHERE email = user_email;
    
    IF NOT FOUND THEN
        RETURN jsonb_build_object('allowed', false, 'reason', 'User not found');
    END IF;
    
    -- Check if trial has expired for free users
    IF user_record.plan = 'free' AND user_record.trial_ends_at < NOW() THEN
        RETURN jsonb_build_object('allowed', false, 'reason', 'Trial expired');
    END IF;
    
    -- Check specific limits based on event type
    CASE event_type
        WHEN 'agent_call' THEN
            IF user_record.plan = 'free' AND user_record.agent_tokens_used >= 20 THEN
                RETURN jsonb_build_object('allowed', false, 'reason', 'Agent token limit exceeded');
            END IF;
        WHEN 'voice_usage' THEN
            IF user_record.plan = 'free' AND user_record.voice_usage_count >= 10 THEN
                RETURN jsonb_build_object('allowed', false, 'reason', 'Voice usage limit exceeded');
            END IF;
    END CASE;
    
    -- If we get here, the user is allowed
    RETURN jsonb_build_object('allowed', true, 'plan', user_record.plan);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to increment usage counters
CREATE OR REPLACE FUNCTION increment_usage(user_email VARCHAR, event_type VARCHAR, amount INTEGER DEFAULT 1)
RETURNS VOID AS $$
BEGIN
    CASE event_type
        WHEN 'agent_call' THEN
            UPDATE public.users 
            SET agent_tokens_used = agent_tokens_used + amount 
            WHERE email = user_email;
        WHEN 'voice_usage' THEN
            UPDATE public.users 
            SET voice_usage_count = voice_usage_count + amount 
            WHERE email = user_email;
    END CASE;
    
    -- Log the event
    INSERT INTO public.usage_events (user_id, event_type, metadata)
    SELECT id, event_type, jsonb_build_object('amount', amount)
    FROM public.users WHERE email = user_email;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
