import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import EbookCard from "@/components/EbookCard";
import { Input } from "@/components/ui/input";
import { FALLBACK_EBOOKS } from "@/lib/catalogFallback";

export default function Loja() {
  const [q, setQ] = useState("");
  const catalog = useMemo(() => [...FALLBACK_EBOOKS].sort((a, b) => a.title.localeCompare(b.title, "pt-BR")), []);
  const filtered = catalog.filter((ebook) => {
    const term = q.trim().toLocaleLowerCase("pt-BR");
    return !term || [ebook.title, ebook.author, ebook.synopsis, ebook.description]
      .some((field) => (field ?? "").toLocaleLowerCase("pt-BR").includes(term));
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
      <PageMeta title="Loja" description="Explore a coleção de e-books digitais e encontre sua próxima leitura." />
      <div className="max-w-2xl space-y-3">
        <h1 className="font-heading text-4xl md:text-5xl">A Estante</h1>
        <p className="text-lg text-muted-foreground">
          Explore nossa coleção de e-books. Os títulos com checkout configurado podem ser comprados diretamente pela plataforma de pagamento.
        </p>
      </div>
      <div className="mt-10 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por título, autor ou tema…" className="pl-9" aria-label="Buscar e-books" />
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-stone-300 p-12 text-center">
          <SearchX className="size-8 text-muted-foreground" aria-hidden />
          <p className="font-heading text-lg font-semibold">Nenhum e-book encontrado</p>
          <p className="max-w-sm text-sm text-muted-foreground">Tente outro termo de busca.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-3" data-testid="store-grid">
          {filtered.map((ebook) => <EbookCard key={ebook.id} ebook={ebook} />)}
        </div>
      )}
    </div>
  );
}
