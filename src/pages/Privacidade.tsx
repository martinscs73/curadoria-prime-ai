const Privacidade = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-2 font-display text-3xl font-bold md:text-4xl">Política de Privacidade</h1>
          <p className="mb-10 text-sm text-muted-foreground">Última atualização: março de 2026</p>

          <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">1. Identificação do Site e do Responsável</h2>
              <p>O Curadoria Prime (https://curadoriaprime.com) é um site dedicado a reviews e comparativos de tecnologia focado no público brasileiro.</p>
              <p className="mt-2">O responsável pelo tratamento dos dados pessoais é Cristian Martins, pseudônimo usado para preservar a privacidade do autor e manter a identidade da marca.</p>
              <p className="mt-2">Para contato sobre assuntos relacionados à privacidade e proteção de dados, envie e-mail para <a href="mailto:contato@curadoriaprime.com" className="text-primary hover:text-gold-light">contato@curadoriaprime.com</a>.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">2. Dados Coletados</h2>
              <p>Coletamos apenas os dados fornecidos voluntariamente pelos usuários, como nome e e-mail em formulários de contato e inscrição na newsletter.</p>
              <p className="mt-2">Também utilizamos cookies e ferramentas de análise, como Google Analytics 4 e Google AdSense, para coletar informações sobre a navegação e comportamento dos usuários no site.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">3. Finalidade do Uso dos Dados</h2>
              <ul className="mt-2 list-inside list-disc space-y-1">
                <li>Melhorar a experiência do usuário no site</li>
                <li>Enviar newsletters com conteúdos relevantes e autorizados</li>
                <li>Analisar o tráfego e comportamento dos visitantes</li>
                <li>Personalizar conteúdos, ofertas e anúncios, respeitando a privacidade</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">4. Uso de Cookies e Consentimento</h2>
              <p>Utilizamos cookies para garantir o bom funcionamento e desempenho do site, oferecer funcionalidades essenciais e exibir anúncios personalizados via Google AdSense.</p>
              <p className="mt-2">Para reforçar nossa conformidade com a LGPD, implementamos um banner de consentimento de cookies, permitindo que o usuário gerencie suas preferências de forma clara e transparente.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">5. Proteção Anti-Spam</h2>
              <p>Para proteger os formulários de contato contra mensagens indesejadas, utilizamos ferramentas de filtragem automática de spam.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">6. Links de Afiliados e Independência Editorial</h2>
              <p>O Curadoria Prime participa de programas de afiliados, incluindo o Amazon Associates, Magalu e Kabum. Alguns links presentes em nossos reviews e comparativos são rastreados para comissão.</p>
              <p className="mt-2 font-medium text-foreground">Nossas avaliações são independentes e não são influenciadas por essas comissões. Nosso compromisso é com a transparência e honestidade para ajudar você a tomar a melhor decisão.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">7. Compartilhamento de Dados</h2>
              <p>Não vendemos ou compartilhamos dados pessoais com terceiros, exceto quando necessário para o funcionamento das ferramentas integradas ao site ou em cumprimento de obrigações legais.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">8. Direitos dos Usuários Conforme a LGPD</h2>
              <p>Os usuários têm direito a acessar, corrigir, eliminar seus dados pessoais, bem como solicitar informações sobre o uso desses dados, conforme previsto na Lei Geral de Proteção de Dados (LGPD).</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">9. Contato para Dúvidas sobre Privacidade</h2>
              <p>Para exercer seus direitos ou esclarecer dúvidas, entre em contato pelo e-mail <a href="mailto:contato@curadoriaprime.com" className="text-primary hover:text-gold-light">contato@curadoriaprime.com</a>.</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-lg font-semibold text-foreground">10. Atualizações da Política</h2>
              <p>Esta política pode ser atualizada periodicamente. Alterações relevantes serão comunicadas por meio de aviso em destaque no site e, quando aplicável, por e-mail aos usuários cadastrados.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacidade;
