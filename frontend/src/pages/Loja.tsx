import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SearchX } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import EbookCard from "@/components/EbookCard";
import { apiGet } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Ebook } from "@/lib/types";
import { FALLBACK_EBOOKS } from "@/lib/catalogFallback";

type Sort = "relevancia" | "preco-asc" | "preco-desc" | "titulo";

export default function Loja() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("relevancia");

  const { data, isError } = useQuery({
    queryKey: ["ebooks"],
    queryFn: () => apiGet<Ebook[]>("/ebooks"),
  });

  const catalog = [...FALLBACK_EBOOKS, ...(data ?? [])].reduce<Ebook[]>((items, ebook) => {
    const index = items.findIndex((item) => item.title.toLocaleLowerCase("pt-BR") === ebook.title.toLocaleLowerCase("pt-BR"));
    if (index >= 0) {
      items[index] = { ...items[index], ...ebook, cover_url: ebook.cover_url || items[index].cover_url, hotmart_url: ebook.hotmart_url || items[index].hotmart_url };
    } else {
      items.push(ebook);
    }
    return items;
  }, []);
  const filtered = (() => {
    let list = [...catalog];
    const term = q.trim().toLowerCase();
    if (term) {
      list = list.filter((e) =>
        [e.title, e.author, e.synopsis].some((field) => field.toLowerCase().includes(term)),
      );
    }
    switch (sort) {
      case "preco-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "preco-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "titulo":
        list.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  })();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
      <PageMeta
        title="Loja"
        description="Catálogo completo de e-books para toda a família: infantil, contos, valores, guias para pais e aventuras juvenis."
      />

      <div className="max-w-2xl space-y-3">
        <h1 className="font-heading text-4xl md:text-5xl">A Estante</h1>
        <p className="text-lg text-muted-foreground">
          Explore os 38 títulos da coleção. Cada e-book custa R$ 29,90; os links de compra aparecem apenas quando estão configurados.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por título, autor ou tema…"
              data-testid="store-search-input"
              className="pl-9"
              aria-label="Buscar e-books"
            />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
            <SelectTrigger className="sm:w-52" data-testid="store-sort-select" aria-label="Ordenar catálogo">
              <SelectValue>{sort === "relevancia" ? "Ordenar: relevância" : sort === "preco-asc" ? "Menor preço" : sort === "preco-desc" ? "Maior preço" : "Título (A–Z)"}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevancia">Relevância</SelectItem>
              <SelectItem value="preco-asc">Menor preço</SelectItem>
              <SelectItem value="preco-desc">Maior preço</SelectItem>
              <SelectItem value="titulo">Título (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>


      </div>

      {isError && catalog.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-stone-200 bg-card p-6 text-sm text-muted-foreground" data-testid="store-error">
          Não foi possível carregar o catálogo agora. Atualize a página em instantes — a navegação continua
          funcionando.
        </p>
      ) : filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-stone-300 p-12 text-center" data-testid="store-empty">
          <SearchX className="size-8 text-muted-foreground" aria-hidden />
          <p className="font-heading text-lg font-semibold">Nenhum e-book encontrado</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Tente outro termo de busca ou remova os filtros para ver toda a coleção.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2" data-testid="store-grid">
          {catalog.length > 0
            ? filtered.map((ebook) => <EbookCard key={ebook.id} ebook={ebook} />)
            : [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="animate-pulse rounded-2xl bg-card">
                  <div className="aspect-[2/3] rounded-t-2xl bg-stone-200" />
                  <div className="space-y-2 p-4">
                    <div className="h-3 w-1/3 rounded bg-stone-200" />
                    <div className="h-4 w-3/4 rounded bg-stone-200" />
                  </div>
                </div>
              ))}
        </div>
      )}
    </div>
  );
}
