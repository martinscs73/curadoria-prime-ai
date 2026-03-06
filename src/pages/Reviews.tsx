import ReviewCard from "@/components/ReviewCard";
import heroBg from "@/assets/hero-bg.jpg";

const allReviews = [
  { title: "Samsung S90F Vale a Pena em 2026? Review QD-OLED 4K 144Hz", category: "TVs", rating: 5, image: heroBg, excerpt: "A Samsung S90F entrega cores vibrantes e contraste infinito com tecnologia QD-OLED.", badge: "Melhor Custo-Benefício" },
  { title: "JBL Cinema SB180 Vale a Pena em 2026? Review Soundbar 2.1", category: "Soundbars", rating: 4, image: heroBg, excerpt: "Soundbar com subwoofer wireless por um preço acessível." },
  { title: "Galaxy S24 Vale a Pena em 2026? Review Completo Após 2 Anos", category: "Smartphones", rating: 4, image: heroBg, excerpt: "Depois de dois anos de uso intenso, o Galaxy S24 ainda entrega?" },
  { title: "Top 5 Fones de Ouvido Bluetooth até R$ 500: Guia Definitivo", category: "Fones de Ouvido", rating: 5, image: heroBg, excerpt: "Selecionamos os melhores fones Bluetooth com foco total no custo-benefício.", badge: "Mais Acessado" },
  { title: "Samsung DU8000 Vale a Pena em 2026? Review Crystal UHD 4K", category: "TVs", rating: 4, image: heroBg, excerpt: "Uma das TVs 4K mais vendidas do Brasil. Mas será que vale?" },
  { title: "Philips 50PUG7019 Vale a Pena em 2026? Review Google TV 4K", category: "TVs", rating: 3, image: heroBg, excerpt: "Philips aposta no Google TV com preço competitivo. Testamos tudo." },
  { title: "LG SQC1 Review 2026: Vale a Pena?", category: "Soundbars", rating: 4, image: heroBg, excerpt: "Soundbar compacta da LG com boa qualidade sonora para o preço pedido." },
  { title: "Samsung Galaxy A15 Vale a Pena em 2026? Review Completo", category: "Smartphones", rating: 3, image: heroBg, excerpt: "O Galaxy A15 é o celular intermediário mais popular. Testamos a fundo." },
  { title: "Soundcore Liberty 4 NC – O Novo Padrão de Silêncio da Anker?", category: "Fones de Ouvido", rating: 4, image: heroBg, excerpt: "Cancelamento de ruído ativo de ponta, conforto e qualidade sonora premium." },
  { title: "Good Vision Kit 2 Câmeras Wi-Fi Vale a Pena?", category: "Gadgets", rating: 3, image: heroBg, excerpt: "Kit com duas câmeras de segurança Wi-Fi: instalação fácil, mas será que vale?" },
  { title: "iPhone 16e – O Equilíbrio entre Inteligência e Praticidade", category: "Smartphones", rating: 4, image: heroBg, excerpt: "O iPhone mais acessível com chip de inteligência artificial Apple." },
  { title: "JBL Flip 7 — A Caixa de Som Portátil Definitiva para 2026?", category: "Gadgets", rating: 5, image: heroBg, excerpt: "Portátil, potente e à prova d'água: a JBL Flip 7 é imbatível?", badge: "Destaque" },
];

const Reviews = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="mb-3 font-display text-3xl font-bold md:text-4xl">Reviews</h1>
          <p className="text-muted-foreground">
            Análises detalhadas e honestas dos melhores produtos de tecnologia do mercado brasileiro.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allReviews.map((review, i) => (
            <ReviewCard key={i} {...review} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
