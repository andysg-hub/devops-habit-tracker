-- Migration: create_habits_table
-- Creates the core habits table for the DevOps Habit Tracker.
-- No RLS needed for v0.1.0 (no authentication).

create table habits (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  completed_today boolean not null default false,
  created_at timestamptz not null default now()
);
