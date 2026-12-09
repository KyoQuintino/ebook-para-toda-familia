import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Eye, MessageSquare, MousePointerClick, Sparkles } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { apiGet } from "@/lib/api";
import type { AdminStats, Me } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EbookManager from "@/components/painel/EbookManager";
import MessagesPanel from "@/components/painel/MessagesPanel";
import SettingsPanel from "@/components/painel/SettingsPanel";
import UsersPanel from "@/components/painel/UsersPanel";
function StatCard({icon:Icon,label,value}:{icon:typeof Eye;label:string;value:number|string}) { return <div className="rounded-2xl border bg-card p-5"><Icon className="size-5 text-primary"/><p className="mt-3 font-heading text-3xl">{value}</p><p className="text-sm text-muted-foreground">{label}</p></div>; }
export default function Painel() {
 const me=useQuery({queryKey:["me"],queryFn:()=>apiGet<Me>("/me"),retry:false});
 const stats=useQuery({queryKey:["admin-stats"],queryFn:()=>apiGet<AdminStats>("/admin/stats"),enabled:me.data?.role==="admin",retry:false});
 if(me.isLoading)return <div className="mx-auto max-w-7xl px-4 py-14"><div className="h-40 animate-pulse rounded-2xl bg-stone-200"/></div>;
 if(me.isError||me.data?.role!=="admin")return <Navigate to="/sign-in" replace/>;
 return <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
 <PageMeta title="Painel"/><p className="text-sm font-medium uppercase tracking-widest text-primary">Painel</p><h1 className="font-heading text-4xl">Gerencie a estante.</h1>
 <Tabs defaultValue="visao" className="mt-10"><TabsList className="flex-wrap"><TabsTrigger value="visao">Visão geral</TabsTrigger><TabsTrigger value="ebooks">E-books</TabsTrigger><TabsTrigger value="mensagens">Mensagens</TabsTrigger><TabsTrigger value="configuracoes">Configurações</TabsTrigger><TabsTrigger value="usuarios">Administrador</TabsTrigger></TabsList>
 <TabsContent value="visao" className="mt-6"><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"><StatCard icon={BookOpen} label="E-books publicados" value={stats.data?.ebooks??"—"}/><StatCard icon={Eye} label="Visualizações" value={stats.data?.views_total??"—"}/><StatCard icon={MousePointerClick} label="Cliques no checkout" value={stats.data?.clicks_total??"—"}/><StatCard icon={MessageSquare} label="Mensagens" value={stats.data?.contact_messages??"—"}/><StatCard icon={Sparkles} label="Sessões do assistente" value={stats.data?.chat_sessions??"—"}/></div></TabsContent>
 <TabsContent value="ebooks" className="mt-6"><EbookManager/></TabsContent><TabsContent value="mensagens" className="mt-6"><MessagesPanel/></TabsContent><TabsContent value="configuracoes" className="mt-6"><SettingsPanel/></TabsContent><TabsContent value="usuarios" className="mt-6"><UsersPanel/></TabsContent></Tabs></div>;
}
