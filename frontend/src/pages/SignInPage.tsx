import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpenText } from "lucide-react";
import { apiPost } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignInPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false); const [error,setError]=useState("");
  const navigate=useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try { await apiPost("/auth/login",{email,password}); navigate("/painel",{replace:true}); }
    catch { setError("E-mail ou senha inválidos, ou acesso ainda não configurado."); }
    finally { setBusy(false); }
  }
  return <div className="flex min-h-svh bg-background">
    <div className="hidden flex-1 flex-col justify-between bg-[#1C1917] p-12 text-[#FAF7F2] lg:flex">
      <Link to="/" className="flex items-center gap-2.5"><BookOpenText className="size-6"/>E-book para toda família</Link>
      <div className="space-y-4"><h1 className="font-heading text-4xl">Painel administrativo</h1><p className="max-w-md text-white/70">Acesso reservado ao responsável pela loja.</p></div>
      <p className="text-xs text-white/50">Leitura em família, todos os dias.</p>
    </div>
    <div className="flex flex-1 items-center justify-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4">
        <h2 className="font-heading text-2xl font-semibold">Entrar no painel</h2>
        <div className="space-y-1.5"><Label htmlFor="admin-email">E-mail</Label><Input id="admin-email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></div>
        <div className="space-y-1.5"><Label htmlFor="admin-password">Senha</Label><Input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={busy}>{busy?"Verificando…":"Entrar"}</Button>
      </form>
    </div>
  </div>;
}
