import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
export default function UsersPanel() {
 const {data}=useQuery({queryKey:["users"],queryFn:()=>apiGet<{email:string;role:string}>("/me")});
 return <div className="space-y-3"><h2 className="font-heading text-xl font-semibold">Administrador</h2><p className="text-sm text-muted-foreground">Conta com acesso administrativo à loja.</p><div className="rounded-xl border p-4"><p>{data?.email??"Carregando…"}</p><Badge>Administrador</Badge></div></div>;
}
