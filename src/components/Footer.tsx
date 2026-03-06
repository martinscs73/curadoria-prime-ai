import { Link } from "react-router-dom";
import { Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="font-display text-lg font-bold">
              Curadoria<span className="text-gold-gradient"> Prime</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Os melhores produtos de tecnologia, testados e aprovados para você.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Categorias */}
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-primary">Categorias</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/categorias" className="transition-colors hover:text-foreground">TVs</Link></li>
              <li><Link to="/categorias" className="transition-colors hover:text-foreground">Soundbars</Link></li>
              <li><Link to="/categorias" className="transition-colors hover:text-foreground">Smartphones</Link></li>
              <li><Link to="/categorias" className="transition-colors hover:text-foreground">Fones de Ouvido</Link></li>
              <li><Link to="/categorias" className="transition-colors hover:text-foreground">Gadgets</Link></li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-primary">Site</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/reviews" className="transition-colors hover:text-foreground">Reviews</Link></li>
              <li><Link to="/comparativos" className="transition-colors hover:text-foreground">Comparativos</Link></li>
              <li><Link to="/sobre" className="transition-colors hover:text-foreground">Sobre</Link></li>
              <li><Link to="/contato" className="transition-colors hover:text-foreground">Contato</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-primary">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacidade" className="transition-colors hover:text-foreground">Política de Privacidade</Link></li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground/60">
              Este site participa de programas de afiliados. As avaliações são independentes e não influenciadas por comissões.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Curadoria Prime. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
