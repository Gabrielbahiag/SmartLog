import type { User } from "@supabase/supabase-js";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { AppUserBootstrapStrategy } from "@/features/auth/types";

const bootstrapStrategy: AppUserBootstrapStrategy = "supabase_trigger";

async function ensureAppUser(user: User) {
  if (bootstrapStrategy === "supabase_trigger") return;

  // If your team decides to NOT use a DB trigger, implement:
  // await fetch("/api/users/bootstrap", {
  //   method: "POST",
  //   headers: { "content-type": "application/json" },
  //   body: JSON.stringify({ authUserId: user.id }),
  // });
  throw new Error(
    `App user bootstrap is set to api_call, but /api/users/bootstrap is not implemented (authUserId=${user.id}).`,
  );
}

export async function signInWithEmailPassword(input: {
  email: string;
  password: string;
}) {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase.auth.signInWithPassword(input);
  if (error) throw error;
  return data;
}

export async function signUpWithEmailPassword(input: {
  email: string;
  password: string;
}) {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
  });
  if (error) throw error;

  if (data.user) {
    await ensureAppUser(data.user);
  }

  return data;
}

export async function signOut() {
  const supabase = createSupabaseBrowserClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getBrowserUser() {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data.user;
}

