import { Tv, Speaker, Smartphone, Headphones, Cpu } from "lucide-react";
import CategoryCard from "@/components/CategoryCard";

const categories = [
  { icon: <Tv className="h-6 w-6" />, label: "TVs", count: 8, description: "Smart TVs 4K, OLED, QLED e LED das melhores marcas" },
  { icon: <Speaker className="h-6 w-6" />, label: "Soundbars", count: 5, description: "Barras de som com subwoofer, Bluetooth e Wi-Fi" },
  { icon: <Smartphone className="h-6 w-6" />, label: "Smartphones", count: 4, description: "Celulares Android e iPhone com análises de uso real" },
  { icon: <Headphones className="h-6 w-6" />, label: "Fones de Ouvido", count: 3, description: "Fones Bluetooth, in-ear, over-ear e com ANC" },
  { icon: <Cpu className="h-6 w-6" />, label: "Gadgets", count: 6, description: "Câmeras, caixas de som, acessórios e mais" },
];

const Categorias = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="mb-3 font-display text-3xl font-bold md:text-4xl">Categorias</h1>
          <p className="text-muted-foreground">
            Explore nossos reviews e comparativos organizados por categoria de produto.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="group rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/30 hover:glow-gold"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                {cat.icon}
              </div>
              <h2 className="mb-2 font-display text-xl font-bold">{cat.label}</h2>
              <p className="mb-3 text-sm text-muted-foreground">{cat.description}</p>
              <span className="text-xs font-medium text-primary">{cat.count} reviews disponíveis →</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categorias;
