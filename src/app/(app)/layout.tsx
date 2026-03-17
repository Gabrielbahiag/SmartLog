import type { PropsWithChildren } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function signOutAction() {
  "use server";

  const supabase = createSupabaseServerClient();
  await supabase.auth.signOut();
}

export default async function AppLayout({ children }: PropsWithChildren) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
          <Link className="text-sm font-semibold" href="/dashboard">
            SmartLog
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-zinc-600 dark:text-zinc-400 sm:inline">
              {user?.email ?? ""}
            </span>
            <form action={signOutAction}>
              <Button variant="secondary" size="sm" type="submit">
                Sair
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}

