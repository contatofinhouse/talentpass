import { Link } from "react-router-dom";
import LegalPageLayout from "@/components/LegalPageLayout";
import SeoHead from "@/components/SeoHead";

const PrivacyPolicy = () => {
  return (
    <>
      <SeoHead
        title="Política de Privacidade & Sigilo LGPD | TalentPass"
        description="Política de Privacidade e Proteção de Dados (LGPD - Lei nº 13.709/2018) do TalentPass. Garantia técnica e jurídica de sigilo financeiro individual perante o empregador (Finhouse CNPJ 60.806.192/0001-50)."
        canonicalPath="/politica-de-privacidade"
      />
      <LegalPageLayout
        title="Política de Privacidade & Proteção de Dados (LGPD)"
        lastUpdated="31 de dezembro de 2026"
      >
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">1. Compromisso de Privacidade e Sigilo</h2>
          <p className="mb-4">
            A <strong>TalentPass</strong>, plataforma corporativa de saúde financeira, educação previdenciária e
            conformidade psicossocial (NR-1), desenvolvida e mantida pela <strong>Finhouse</strong> (CNPJ{" "}
            <strong>60.806.192/0001-50</strong>), trata a privacidade e o sigilo individual como pilares inegociáveis.
            Esta Política descreve de forma transparente como coletamos, utilizamos, isolamos e protegemos dados
            pessoais em estrita conformidade com a{" "}
            <strong>Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">2. Dados Coletados e Minimização</h2>
          <p className="mb-4">Seguimos o princípio da necessidade e minimização de dados da LGPD:</p>
          <h3 className="mb-3 text-xl font-semibold">2.1 Dados Cadastrais Fornecidos pelo Usuário</h3>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Nome e endereço de e-mail (corporativo ou pessoal, conforme modalidade de convite);</li>
            <li>Vínculo organizacional (empresa empregadora parceira, para liberação gratuita do benefício);</li>
            <li>Telefone/WhatsApp opcional, apenas quando o usuário solicita atendimento consultivo individual;</li>
            <li>Progresso nas trilhas educativas, checklists e simulações salvas voluntariamente pelo titular.</li>
          </ul>
          <h3 className="mb-3 text-xl font-semibold">2.2 Dados Técnicos de Segurança</h3>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Registros de acesso (Marco Civil da Internet — Lei nº 12.965/2014): data, hora e IP criptografado;</li>
            <li>Métricas técnicas anônimas de desempenho e estabilidade da aplicação web.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">
            3. Barreira de Sigilo entre Colaborador e Empresa Empregadora (RH)
          </h2>
          <p className="mb-4">
            <strong>A empresa empregadora (RH ou lideranças) NÃO tem acesso aos dados financeiros individuais</strong>,
            respostas de diagnóstico, simulações previdenciárias, dívidas, patrimônio ou solicitações de atendimento de
            nenhum colaborador.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Isolamento Técnico (Row-Level Security):</strong> Os dados individuais de planejamento são
              isolados no banco de dados por políticas criptográficas vinculadas exclusivamente ao identificador do
              titular.
            </li>
            <li>
              <strong>Relatórios Institucionalmente Anonimizados:</strong> O RH visualiza somente indicadores
              estatísticos agregados de engajamento e o Dossiê institucional de evidências para a NR-1 e Lei
              14.831/2024.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">4. Bases Legais e Finalidades (Art. 7º da LGPD)</h2>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Execução de contrato / procedimentos preliminares:</strong> Disponibilizar acesso gratuito ao
              portal do colaborador, simuladores, trilhas didáticas e painel do RH;
            </li>
            <li>
              <strong>Consentimento livre e específico:</strong> Quando o titular solicita voluntariamente contato com
              especialista financeiro ou previdenciário;
            </li>
            <li>
              <strong>Prevenção à fraude e segurança (Art. 7º, IX e Art. 11, II, g):</strong> Proteger contas contra
              acessos indevidos e garantir integridade da plataforma;
            </li>
            <li>
              <strong>Cumprimento de obrigação legal ou regulatória:</strong> Guarda de registros exigidos pelo Marco
              Civil da Internet e normas aplicáveis.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">5. Compartilhamento Restrito e Operadores</h2>
          <p className="mb-4">
            A TalentPass <strong>jamais vende, aluga ou comercializa dados pessoais</strong>. O tratamento conta apenas
            com infraestrutura tecnológica certificada:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Infraestrutura de Nuvem e Banco de Dados:</strong> Vercel Inc. (hospedagem Edge com TLS 1.3) e
              Supabase Inc. (banco de dados PostgreSQL criptografado em repouso com AES-256);
            </li>
            <li>
              <strong>Autoridades públicas:</strong> Exclusivamente mediante requisição legal ou ordem judicial válida.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">6. Segurança da Informação</h2>
          <p className="mb-4">
            Aplicamos controles rigorosos detalhados em nossa{" "}
            <Link to="/seguranca" className="font-semibold text-primary underline">
              Central de Segurança &amp; Compliance TI
            </Link>
            , incluindo HTTPS/TLS 1.3 estrito com HSTS Preload, Content-Security-Policy (CSP), proteção contra XSS e
            clickjacking, criptografia AES-256 e controle de acesso baseado em papéis (RBAC + RLS).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">7. Direitos do Titular de Dados (Art. 18 da LGPD)</h2>
          <p className="mb-4">A qualquer momento, você pode solicitar gratuitamente:</p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Confirmação da existência de tratamento e acesso integral aos seus dados;</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>Anonimização, bloqueio ou eliminação definitiva de sua conta e dados pessoais;</li>
            <li>Portabilidade e revogação de consentimento a qualquer tempo.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">8. Controladora e Canal do Encarregado (DPO)</h2>
          <ul className="list-none space-y-2">
            <li>
              <strong>Controladora:</strong> Finhouse — CNPJ 60.806.192/0001-50
            </li>
            <li>
              <strong>Plataforma:</strong> TalentPass (<code>https://talentpass.com.br</code>)
            </li>
            <li>
              <strong>Canal Oficial LGPD / DPO:</strong> WhatsApp Corporativo (11) 95584-2951
            </li>
          </ul>
        </section>
      </LegalPageLayout>
    </>
  );
};

export default PrivacyPolicy;
