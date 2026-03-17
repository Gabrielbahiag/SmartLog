import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <Card>
      <CardHeader className="space-y-1">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Rota protegida (placeholder) para validar autenticação.
        </p>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div>
          <span className="font-medium">Usuário:</span>{" "}
          <span className="text-zinc-700 dark:text-zinc-300">
            {user?.email ?? "—"}
          </span>
        </div>
        <div className="text-zinc-600 dark:text-zinc-400">
          Próximos módulos: catálogo, clientes, pedidos, roteirização, mapa.
        </div>
      </CardContent>
    </Card>
  );
}

