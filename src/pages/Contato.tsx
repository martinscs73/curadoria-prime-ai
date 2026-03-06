import { useState } from "react";
import { Instagram, Youtube, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contato = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ nome: "", email: "", assunto: "", mensagem: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada!",
      description: "Recebemos sua mensagem e entraremos em contato em até 2 dias úteis.",
    });
    setForm({ nome: "", email: "", assunto: "", mensagem: "" });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 font-display text-3xl font-bold md:text-4xl">Contato</h1>
          <p className="mb-8 text-muted-foreground">
            Tem uma sugestão de produto, quer propor uma parceria ou encontrou algo errado? Fale conosco.
          </p>

          <form onSubmit={handleSubmit} className="mb-10 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                placeholder="Nome completo"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                required
                className="border-border bg-card"
              />
              <Input
                placeholder="E-mail"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="border-border bg-card"
              />
            </div>
            <Input
              placeholder="Assunto"
              value={form.assunto}
              onChange={(e) => setForm({ ...form, assunto: e.target.value })}
              required
              className="border-border bg-card"
            />
            <Textarea
              placeholder="Sua mensagem"
              value={form.mensagem}
              onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
              required
              rows={5}
              className="border-border bg-card"
            />
            <Button type="submit" className="gradient-gold font-semibold text-primary-foreground hover:opacity-90">
              Enviar Mensagem
            </Button>
          </form>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-5">
              <Mail className="mb-2 h-5 w-5 text-primary" />
              <h3 className="mb-1 font-display text-sm font-semibold">E-mail</h3>
              <a href="mailto:contato@curadoriaprime.com" className="text-sm text-muted-foreground hover:text-primary">
                contato@curadoriaprime.com
              </a>
            </div>
            <div className="rounded-lg border border-border bg-card p-5">
              <Clock className="mb-2 h-5 w-5 text-primary" />
              <h3 className="mb-1 font-display text-sm font-semibold">Tempo de Resposta</h3>
              <p className="text-sm text-muted-foreground">Até 2 dias úteis</p>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <a href="#" className="text-muted-foreground transition-colors hover:text-primary" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground transition-colors hover:text-primary" aria-label="YouTube">
              <Youtube className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground">Política Editorial:</strong> O Curadoria Prime não aceita guest posts pagos nem publica reviews patrocinados sem divulgação transparente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;
