import { Link } from "react-router-dom";
import LegalPageLayout from "@/components/LegalPageLayout";
import SeoHead from "@/components/SeoHead";

const TermsConditions = () => {
  return (
    <>
      <SeoHead
        title="Termos e Condições de Uso | TalentPass"
        description="Termos e Condições de Uso da plataforma corporativa TalentPass (Finhouse CNPJ 60.806.192/0001-50): saúde financeira, educação previdenciária e conformidade NR-1 a custo zero para o RH."
        canonicalPath="/termos-e-condicoes"
      />
      <LegalPageLayout title="Termos e Condições de Uso" lastUpdated="31 de dezembro de 2026">
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">1. Identificação e Aceitação</h2>
          <p className="mb-4">
            Bem-vindo(a) ao <strong>TalentPass</strong> (<code>https://talentpass.com.br</code>), plataforma
            corporativa B2B desenvolvida e operada por <strong>Finhouse</strong>, pessoa jurídica inscrita no{" "}
            <strong>CNPJ sob o nº 60.806.192/0001-50</strong>. Ao acessar ou utilizar a plataforma como gestor(a) de
            Recursos Humanos ou colaborador(a), você declara ter lido e concordado com estes Termos e com nossa{" "}
            <Link to="/politica-de-privacidade" className="font-semibold text-primary underline">
              Política de Privacidade (LGPD)
            </Link>
            .
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">2. Objeto da Plataforma e Modelo Custo Zero para Empresas</h2>
          <p className="mb-4">
            O TalentPass disponibiliza às empresas parceiras e seus colaboradores:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Para Colaboradores:</strong> Guias práticos e didáticos de saúde financeira, simuladores
              educacionais de juros compostos e previdência privada (PGBL/VGBL), além de canal opcional e sigiloso para
              orientação especializada;
            </li>
            <li>
              <strong>Para o RH / Empresa:</strong> Portal de ativação gratuita, acompanhamento estatístico agregado e
              emissão de documentação institucional de apoio à gestão de riscos psicossociais (NR-1 e Lei 14.831/2024).
            </li>
          </ul>
          <p className="mb-4">
            A implantação e o uso da plataforma digital pelo departamento de Recursos Humanos possuem{" "}
            <strong>custo R$ 0 (isento de mensalidade ou taxa por colaborador)</strong>. Eventual contratação de
            produtos financeiros ou previdenciários por colaboradores é 100% opcional, individual e regida por contrato
            próprio junto às instituições financeiras/seguradoras devidamente autorizadas pelos órgãos reguladores
            (BACEN, CVM, SUSEP).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">3. Caráter Educacional das Simulações</h2>
          <p className="mb-4">
            Os conteúdos, calculadoras, comparativos e guias disponibilizados no aplicativo possuem caráter
            estritamente <strong>educacional e informativo</strong>, não configurando promessa de rentabilidade futura.
            Decisões financeiras ou previdenciárias devem sempre considerar o perfil individual de cada titular.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">4. Segurança da Conta e Uso Aceitável</h2>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>O usuário compromete-se a fornecer dados verídicos e manter o sigilo de suas credenciais de acesso;</li>
            <li>
              É vedado tentar contornar controles de autenticação, realizar engenharia reversa, varreduras abusivas ou
              utilizar a plataforma para fins ilícitos;
            </li>
            <li>
              Diretrizes técnicas de segurança e divulgação responsável (RFC 9116) estão publicadas em{" "}
              <Link to="/seguranca" className="font-semibold text-primary underline">
                talentpass.com.br/seguranca
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">5. Propriedade Intelectual</h2>
          <p className="mb-4">
            Todos os textos, simuladores, marcas, identidade visual, códigos-fonte e materiais audiovisuais do
            TalentPass são protegidos pela legislação brasileira de Propriedade Intelectual (Lei nº 9.609/98 e Lei nº
            9.610/98), sendo titularidade da Finhouse.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">6. Legislação Aplicável e Foro</h2>
          <p className="mb-4">
            Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o Foro da Comarca de São
            Paulo/SP para dirimir eventuais controvérsias, ressalvadas as disposições legais aplicáveis.
          </p>
        </section>
      </LegalPageLayout>
    </>
  );
};

export default TermsConditions;
