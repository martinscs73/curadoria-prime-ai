import ReviewCard from "@/components/ReviewCard";
import heroBg from "@/assets/hero-bg.jpg";

const comparativos = [
  { title: "Samsung HW-B400F vs JBL SB180 vs LG SQC1: Qual Soundbar Comprar?", category: "Soundbars", rating: 5, image: heroBg, excerpt: "Comparamos as três soundbars mais populares do mercado.", badge: "Comparativo" },
  { title: "Samsung U8600F vs LG AU801 vs Philips 50PUG7019: Qual TV 4K 50″ Comprar?", category: "TVs", rating: 4, image: heroBg, excerpt: "Três TVs 4K de 50 polegadas em uma comparação lado a lado.", badge: "Comparativo" },
  { title: "Roku vs Fire TV Stick 4K: Qual é Melhor em 2026?", category: "Gadgets", rating: 4, image: heroBg, excerpt: "Os dois sticks de streaming mais vendidos em uma comparação completa.", badge: "Comparativo" },
  { title: "Samsung Galaxy S25 5G vs Galaxy S24: Vale o Upgrade?", category: "Smartphones", rating: 4, image: heroBg, excerpt: "Comparação completa entre as duas gerações do Galaxy S.", badge: "Comparativo" },
];

const Comparativos = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="mb-3 font-display text-3xl font-bold md:text-4xl">Comparativos</h1>
          <p className="text-muted-foreground">
            Comparações lado a lado para ajudar você a escolher o melhor produto para sua necessidade.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {comparativos.map((comp, i) => (
            <ReviewCard key={i} {...comp} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Comparativos;
