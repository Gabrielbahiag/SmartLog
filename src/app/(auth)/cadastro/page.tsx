"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUpWithEmailPassword } from "@/features/auth/api";
import { signupSchema, type SignupValues } from "@/features/auth/schemas";

export default function CadastroPage() {
  const router = useRouter();
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await signUpWithEmailPassword({
        email: values.email,
        password: values.password,
      });

      toast.success(
        "Conta criada! Se sua configuração exigir confirmação por email, verifique sua caixa de entrada.",
      );
      router.replace("/dashboard");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Não foi possível criar sua conta.";
      toast.error(message);
    }
  });

  const {
    formState: { errors, isSubmitting },
    register,
  } = form;

  return (
    <Card>
      <CardHeader className="space-y-1">
        <h1 className="text-xl font-semibold">Criar conta</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Cadastro padrão cria usuário Motorista. Administrador é criado pela
          gestão.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="voce@empresa.com"
              {...register("email")}
            />
            {errors.email?.message ? (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              {...register("password")}
            />
            {errors.password?.message ? (
              <p className="text-sm text-red-600">{errors.password.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar senha</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword?.message ? (
              <p className="text-sm text-red-600">
                {errors.confirmPassword.message}
              </p>
            ) : null}
          </div>

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Criando..." : "Criar conta"}
          </Button>

          <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
            Já tem conta?{" "}
            <Link
              className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-50"
              href="/login"
            >
              Entrar
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

