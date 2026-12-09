import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import PageMeta from "@/components/PageMeta";
import EbookCard from "@/components/EbookCard";
import TrustBadges from "@/components/TrustBadges";
import { CATEGORIES } from "@/lib/categories";
import { FALLBACK_EBOOKS } from "@/lib/catalogFallback";
import type { Ebook } from "@/lib/types";

const HERO_IMG =
  "https://images.unsplash.com/photo-1714646793075-6dbfc604e664?crop=entropy&cs=srgb&fm=jpg&q=85";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.4 },
};

export default function Home() {
  const featuredBooks = FALLBACK_EBOOKS.filter((ebook) => ebook.featured).slice(0, 4);

  return (
    <div>
      <PageMeta
        title="Loja de e-books para toda a família"
        description="E-books infantis, contos, aventuras juvenis e guias para pais. Compra segura via Hotmart, acesso imediato em PDF e ePub e garantia de 7 dias."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1C1917]">
        <img
          src={HERO_IMG}
          alt="Família lendo um livro junta"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,25,23,0.72)_0%,rgba(28,25,23,0.86)_100%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 md:py-28 lg:flex-row lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl space-y-6 text-[#FAF7F2]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs backdrop-blur">
              <ShieldCheck className="size-4 text-green-400" aria-hidden />
              Uma estante digital para sua família
            </span>
            <h1 className="font-heading text-4xl leading-[1.1] sm:text-5xl lg:text-[3.25rem]">
              Histórias que juntam a família na mesma página.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              E-books infantis, contos, aventuras juvenis e guias para pais — com opções de leitura para diferentes momentos e interesses.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/loja" data-testid="hero-cta-loja" className={buttonVariants({ size: "lg" })}>
                Ver Coleção
                <ArrowRight className="size-4" aria-hidden />
              </Link>

            </div>
            <TrustBadges tone="inverse" className="pt-2" />
          </motion.div>

          {featuredBooks.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:ml-auto"
            >
              <Link
                to={`/livro/${featuredBooks[0].id}`}
                data-testid="hero-featured-card"
                className="group block w-56 rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
              >
                {featuredBooks[0].cover_url ? (
                  <img
                    src={featuredBooks[0].cover_url}
                    alt={`Capa do e-book ${featuredBooks[0].title}`}
                    className="aspect-[2/3] w-full rounded-xl object-cover"
                  />
                ) : null}
                <p className="mt-3 font-heading text-sm font-semibold text-white">{featuredBooks[0].title}</p>
                <p className="text-xs text-white/70">Mais detalhes na loja →</p>
              </Link>
            </motion.div>
          ) : null}
        </div>
      </section>

      {/* Categorias */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <motion.div {...fadeUp} className="space-y-2">
          <h2 className="font-heading text-3xl">Para cada idade, uma história</h2>
          <p className="max-w-xl text-muted-foreground">
            Do primeiro livro de bebê aos mistérios juvenis — e apoio para quem lê junto.
          </p>
        </motion.div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map(({ name, icon: Icon, blurb }, i) => (
            <motion.div key={name} {...fadeUp} transition={{ duration: 0.4, delay: i * 0.05 }}>
              <Link
                to={`/loja?categoria=${encodeURIComponent(name)}`}
                data-testid={`home-category-${i}`}
                className="flex h-full flex-col gap-2 rounded-2xl border border-stone-200/80 bg-card p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-heading text-base font-semibold">{name}</span>
                <span className="text-sm text-muted-foreground">{blurb}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Destaques */}
      <section className="bg-secondary/60 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-heading text-3xl">Destaques da estante</h2>
              <p className="text-muted-foreground">Os e-books mais amados pelas famílias leitoras.</p>
            </div>
            <Link to="/loja" data-testid="home-see-all" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              Ver todos os e-books
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </motion.div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBooks.map((ebook) => (
              <EbookCard key={ebook.id} ebook={ebook} />
            ))}

          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between md:py-20">
          <div className="space-y-2 text-primary-foreground">
            <h2 className="font-heading text-3xl md:text-4xl">Comece hoje a nova tradição da sua família.</h2>
            <p className="max-w-xl text-primary-foreground/85">
              Escolha o primeiro e-book, receba em segundos no seu e-mail e leia hoje mesmo — com garantia de 7 dias.
            </p>
          </div>
          <Link
            to="/loja"
            data-testid="home-final-cta"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-8 text-sm font-medium text-primary transition-colors hover:bg-white/90 active:scale-[0.98]"
          >
            Escolher meu primeiro e-book
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
