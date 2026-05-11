import { createClient } from "@supabase/supabase-js";

// Used only by post-deploy E2E tests for seeding and cleaning up test data.
// The service role key bypasses RLS and must NEVER appear in frontend code.
// It is passed in via GitHub Actions secrets as environment variables.

export const TEST_PREFIX = "[E2E-TEST]";

function getAdminClient() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL ?? "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Real E2E tests require VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars. " +
      "These are set automatically in GitHub Actions. For local use, export them before running."
    );
  }

  return createClient(supabaseUrl, serviceRoleKey);
}

export async function cleanupTestHabits() {
  await getAdminClient()
    .from("habits")
    .delete()
    .like("title", `${TEST_PREFIX}%`);
}
