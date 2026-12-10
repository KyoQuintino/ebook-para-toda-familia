import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import PageMeta from "@/components/PageMeta";

type VideoItem = {
  id: string;
  title: string;
  description: string;
  url: string;
};

const videos: VideoItem[] = [
  {
    id: "viver-em-paz",
    title: "Viver em Paz para Morrer em Paz",
    description: "Uma mensagem em vídeo para refletir sobre a vida, a paz e o que realmente importa.",
    url: "https://raw.githubusercontent.com/KyoQuintino/v-deos/main/viver_em_paz_reels_final.mp4",
  },
];

// Converte links do YouTube (watch, youtu.be, shorts) em URLs de embed.
function toEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname.startsWith("/watch")) {
        const v = u.searchParams.get("v");
        return v ? `https://www.youtube.com/embed/${v}` : null;
      }
      if (u.pathname.startsWith("/embed/")) return url;
      if (u.pathname.startsWith("/shorts/")) return `https://www.youtube.com/embed/${u.pathname.split("/")[2] ?? ""}`;
      return null;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube.com/embed${u.pathname}`;
    return null;
  } catch {
    return null;
  }
}

function isMp4(url: string): boolean {
  return /\\.mp4(?:$|[?#])/i.test(url);
}

export default function Videos() {
  const [active, setActive] = useState<VideoItem | null>(null);

  return (
    <div>
      <PageMeta
        title="Vídeos"
        description="Assista aos vídeos e conteúdos especiais da nossa coleção."
      />

      <section className="bg-secondary/60 py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Vídeos</p>
          <h1 className="font-heading text-4xl md:text-5xl">Histórias em movimento.</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Vídeos e mensagens especiais para assistir e compartilhar.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" data-testid="videos-grid">
          {videos.map((video) => (
            <article key={video.id} className="flex flex-col gap-3" data-testid={`videos-card-${video.id}`}>
              <button
                type="button"
                onClick={() => setActive(video)}
                data-testid={`videos-play-${video.id}`}
                className="group relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-stone-200/80 bg-[#1C1917]"
                aria-label={`Reproduzir vídeo ${video.title}`}
              >
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(180,130,70,0.35),transparent_65%)]" />
                <PlayCircle className="relative size-16 text-white drop-shadow transition-transform duration-300 group-hover:scale-110" aria-hidden />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">Assistir vídeo</span>
              </button>
              <div>
                <h2 className="font-heading text-lg font-semibold">{video.title}</h2>
                <p className="text-sm text-muted-foreground">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
          <div className="space-y-2">
            <h2 className="font-heading text-3xl md:text-4xl">Gostou do conteúdo? Conheça nossa coleção.</h2>
            <p className="max-w-xl text-primary-foreground/85">Explore os e-books disponíveis na loja.</p>
          </div>
          <Link to="/loja" data-testid="videos-cta" className={buttonVariants({ size: "lg" }) + " gap-2 bg-white text-primary hover:bg-white/90"}>
            Ver a coleção
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="sm:max-w-3xl" data-testid="videos-dialog">
          {active ? (
            <>
              <DialogTitle className="font-heading text-xl">{active.title}</DialogTitle>
              {isMp4(active.url) ? (
                <video
                  key={active.url}
                  className="aspect-video w-full rounded-xl bg-black"
                  src={active.url}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                >
                  Seu navegador não conseguiu reproduzir este vídeo.
                </video>
              ) : toEmbed(active.url) ? (
                <div className="aspect-video w-full overflow-hidden rounded-xl">
                  <iframe
                    src={toEmbed(active.url) as string}
                    title={active.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <p className="py-6 text-sm text-muted-foreground">O link deste vídeo não é compatível.</p>
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
