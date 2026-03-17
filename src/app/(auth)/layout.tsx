import type { PropsWithChildren } from "react";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-5">
        <aside className="relative hidden overflow-hidden border-r border-zinc-200 bg-zinc-950 text-white dark:border-zinc-800 lg:col-span-2 lg:block">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(37,99,235,0.28),transparent_55%),radial-gradient(900px_circle_at_80%_70%,rgba(6,182,212,0.16),transparent_60%)]" />
          <div className="relative flex h-full flex-col justify-between p-10">
            <div className="space-y-10">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <span className="text-sm font-semibold tracking-tight">
                    SL
                  </span>
                </div>
                <div className="leading-tight">
                  <div className="text-lg font-semibold tracking-tight">
                    SmartLog
                  </div>
                  <div className="text-xs text-white/70">Logística</div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Operação e entregas em um só lugar.
                </h2>
                <p className="max-w-sm text-sm leading-6 text-white/70">
                  Acompanhe a rotina da distribuidora com foco em eficiência:
                  estoque, pedidos e rotas.
                </p>
              </div>

              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-block size-1.5 rounded-full bg-cyan-300/80" />
                  <span>Controle de estoque e catálogo</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-block size-1.5 rounded-full bg-blue-300/80" />
                  <span>Pedidos e roteirização do dia</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-block size-1.5 rounded-full bg-white/70" />
                  <span>Acompanhamento de motoristas</span>
                </li>
              </ul>
            </div>

            <div className="text-xs text-white/60">
              © {new Date().getFullYear()} SmartLog
            </div>
          </div>
        </aside>

        <main className="lg:col-span-3">
          <div className="mx-auto flex min-h-dvh w-full max-w-lg items-center px-4 py-10">
            <div className="w-full">
              <div className="mb-8 space-y-2 lg:hidden">
                <div className="text-sm font-semibold tracking-tight">
                  SmartLog
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                  Gestão logística e entregas.
                </div>
              </div>
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

