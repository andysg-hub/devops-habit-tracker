import { supabase } from "./supabaseClient";

export interface Habit {
  id: string;
  title: string;
  completed_today: boolean;
  created_at: string;
}

export async function getHabits(): Promise<Habit[]> {
  const { data, error } = await supabase
    .from("habits")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function addHabit(title: string): Promise<Habit> {
  const { data, error } = await supabase
    .from("habits")
    .insert({ title })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function toggleComplete(
  id: string,
  completed: boolean
): Promise<void> {
  const { error } = await supabase
    .from("habits")
    .update({ completed_today: completed })
    .eq("id", id);

  if (error) throw new Error(error.message);
}
