import { Shield, Eye, Award, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Sobre = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 font-display text-3xl font-bold md:text-4xl">
            Sobre o <span className="text-gold-gradient">Curadoria Prime</span>
          </h1>

          <section className="mb-10">
            <h2 className="mb-3 font-display text-xl font-semibold">Nossa Missão</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              O Curadoria Prime nasceu com um propósito claro: ajudar o consumidor brasileiro a fazer escolhas mais inteligentes na hora de comprar produtos de tecnologia. Publicamos reviews honestos, comparativos detalhados e guias de compra práticos para TVs, soundbars, smartphones, fones de ouvido e gadgets.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Acreditamos que todo mundo merece ter acesso a informações claras e confiáveis antes de investir seu dinheiro. Por isso, nosso foco é sempre o custo-benefício — recomendamos o que realmente vale a pena.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-3 font-display text-xl font-semibold">Metodologia de Avaliação</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Cada produto avaliado no Curadoria Prime passa por uma análise criteriosa baseada em critérios padronizados como desempenho, qualidade de construção, custo-benefício, funcionalidades e experiência de uso real. As notas são atribuídas de 1 a 5 estrelas com total transparência.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-3 font-display text-xl font-semibold">Quem está por trás</h2>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold text-primary">Cristian Martins</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Entusiasta de tecnologia e fundador do Curadoria Prime. Com anos de experiência em análises de produtos, Cristian criou o site para compartilhar conhecimento e ajudar consumidores brasileiros a encontrar os melhores produtos pelo melhor preço.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 font-display text-xl font-semibold">Nossos Valores</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: <Eye className="h-5 w-5" />, title: "Honestidade", desc: "Opiniões reais e sem filtros." },
                { icon: <Shield className="h-5 w-5" />, title: "Independência", desc: "Comissões não influenciam nossas notas." },
                { icon: <Award className="h-5 w-5" />, title: "Qualidade", desc: "Conteúdo detalhado e bem pesquisado." },
                { icon: <Heart className="h-5 w-5" />, title: "Foco no Leitor", desc: "Tudo pensado para ajudar você." },
              ].map((item, i) => (
                <div key={i} className="rounded-lg border border-border bg-secondary/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-primary">
                    {item.icon}
                    <span className="font-display font-semibold">{item.title}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10 rounded-xl border border-primary/20 bg-primary/5 p-6">
            <h2 className="mb-2 font-display text-lg font-semibold">Aviso de Afiliado</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              O Curadoria Prime participa de programas de afiliados, incluindo o Amazon Associates. Isso significa que podemos receber uma comissão quando você clica em nossos links e realiza uma compra. Isso não tem nenhum custo adicional para você e não influencia nossas avaliações, que são sempre honestas e independentes.
            </p>
          </section>

          <div className="text-center">
            <Button asChild className="gradient-gold font-semibold text-primary-foreground">
              <Link to="/reviews">Explore Nossos Reviews</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sobre;
