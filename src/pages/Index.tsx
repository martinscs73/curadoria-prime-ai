import { Link } from "react-router-dom";
import {
  Tv, Speaker, Smartphone, Headphones, Cpu,
  Shield, Eye, Award, ChevronRight, Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReviewCard from "@/components/ReviewCard";
import CategoryCard from "@/components/CategoryCard";
import heroBg from "@/assets/hero-bg.jpg";

const reviews = [
  {
    title: "Samsung S90F Vale a Pena em 2026? Review QD-OLED 4K 144Hz",
    category: "TVs",
    rating: 5,
    image: heroBg,
    excerpt: "A Samsung S90F entrega cores vibrantes e contraste infinito com tecnologia QD-OLED. Analisamos tudo em detalhes.",
    badge: "Melhor Custo-Benefício",
  },
  {
    title: "JBL Cinema SB180 Vale a Pena em 2026? Review Soundbar 2.1",
    category: "Soundbars",
    rating: 4,
    image: heroBg,
    excerpt: "Soundbar com subwoofer wireless por um preço acessível. Será que o som compensa?",
  },
  {
    title: "Galaxy S24 Vale a Pena em 2026? Review Completo Após 2 Anos",
    category: "Smartphones",
    rating: 4,
    image: heroBg,
    excerpt: "Depois de dois anos de uso intenso, o Galaxy S24 ainda entrega? Descubra neste review honesto.",
  },
  {
    title: "Top 5 Fones de Ouvido Bluetooth até R$ 500: Guia Definitivo",
    category: "Fones de Ouvido",
    rating: 5,
    image: heroBg,
    excerpt: "Selecionamos os melhores fones Bluetooth para todos os perfis com foco total no custo-benefício.",
    badge: "Mais Acessado",
  },
  {
    title: "Soundcore Liberty 4 NC – O Novo Padrão de Silêncio da Anker?",
    category: "Fones de Ouvido",
    rating: 4,
    image: heroBg,
    excerpt: "Cancelamento de ruído ativo de ponta, conforto e qualidade sonora premium por um preço competitivo.",
  },
  {
    title: "Good Vision Kit 2 Câmeras Wi-Fi Vale a Pena?",
    category: "Gadgets",
    rating: 3,
    image: heroBg,
    excerpt: "Kit com duas câmeras de segurança Wi-Fi: instalação fácil, mas será que a qualidade é suficiente?",
  },
];

const comparativos = [
  {
    title: "Samsung HW-B400F vs JBL SB180 vs LG SQC1: Qual Soundbar Comprar?",
    category: "Soundbars",
    rating: 5,
    image: heroBg,
    excerpt: "Comparamos as três soundbars mais populares do mercado para ajudar você a escolher a ideal.",
    badge: "Comparativo",
  },
  {
    title: "Samsung U8600F vs LG AU801 vs Philips 50PUG7019: Qual TV 4K 50″ Comprar?",
    category: "TVs",
    rating: 4,
    image: heroBg,
    excerpt: "Três TVs 4K de 50 polegadas em uma comparação lado a lado. Qual oferece mais pelo seu dinheiro?",
    badge: "Comparativo",
  },
  {
    title: "Roku vs Fire TV Stick 4K: Qual é Melhor em 2026?",
    category: "Gadgets",
    rating: 4,
    image: heroBg,
    excerpt: "Os dois sticks de streaming mais vendidos do Brasil em uma comparação completa e imparcial.",
    badge: "Comparativo",
  },
];

const categories = [
  { icon: <Tv className="h-6 w-6" />, label: "TVs", count: 8 },
  { icon: <Speaker className="h-6 w-6" />, label: "Soundbars", count: 5 },
  { icon: <Smartphone className="h-6 w-6" />, label: "Smartphones", count: 4 },
  { icon: <Headphones className="h-6 w-6" />, label: "Fones de Ouvido", count: 3 },
  { icon: <Cpu className="h-6 w-6" />, label: "Gadgets", count: 6 },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Gadgets de tecnologia" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
        </div>
        <div className="container relative z-10 mx-auto px-4 py-20">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              Reviews independentes de tecnologia
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Os melhores produtos de tecnologia,{" "}
              <span className="text-gold-gradient">testados e aprovados</span> para você
            </h1>
            <p className="mb-8 max-w-lg text-lg text-muted-foreground">
              Análises honestas de TVs, soundbars, smartphones e gadgets com foco no custo-benefício para o consumidor brasileiro.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="gradient-gold font-semibold text-primary-foreground hover:opacity-90">
                <Link to="/reviews">Ver Reviews</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:border-primary hover:text-primary">
                <Link to="/comparativos">Ver Comparativos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Categorias</h2>
            <Link to="/categorias" className="flex items-center gap-1 text-sm font-medium text-primary hover:text-gold-light">
              Ver todas <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {categories.map((cat) => (
              <CategoryCard key={cat.label} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reviews */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Conteúdo Recente</h2>
            <Link to="/reviews" className="flex items-center gap-1 text-sm font-medium text-primary hover:text-gold-light">
              Ver todos <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparativos */}
      <section className="border-t border-border bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Comparativos em Destaque</h2>
            <Link to="/comparativos" className="flex items-center gap-1 text-sm font-medium text-primary hover:text-gold-light">
              Ver todos <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comparativos.map((comp, i) => (
              <ReviewCard key={i} {...comp} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center font-display text-2xl font-bold">
            Por que confiar no <span className="text-gold-gradient">Curadoria Prime</span>?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Eye className="h-6 w-6" />,
                title: "Avaliações Independentes",
                desc: "Nossas análises são imparciais. Links de afiliados não influenciam nossas opiniões ou notas.",
              },
              {
                icon: <Shield className="h-6 w-6" />,
                title: "Transparência Total",
                desc: "Divulgamos claramente quando usamos links de afiliados. Honestidade é nosso compromisso.",
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: "Foco no Custo-Benefício",
                desc: "Recomendamos o que realmente vale o investimento para o consumidor brasileiro.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-6 text-center transition-all duration-300 hover:border-primary/30"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-border bg-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-lg text-center">
            <Mail className="mx-auto mb-4 h-8 w-8 text-primary" />
            <h2 className="mb-3 font-display text-2xl font-bold">
              Receba as melhores recomendações
            </h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Inscreva-se na nossa newsletter e receba reviews exclusivos, comparativos e dicas de compra diretamente no seu e-mail.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Seu melhor e-mail"
                type="email"
                className="border-border bg-card"
              />
              <Button className="gradient-gold shrink-0 font-semibold text-primary-foreground hover:opacity-90">
                Inscrever
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
