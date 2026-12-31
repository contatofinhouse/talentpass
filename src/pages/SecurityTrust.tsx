import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  Server,
  EyeOff,
  FileCheck2,
  CheckCircle2,
  GlobeLock,
  Building2,
  ArrowRight,
} from "lucide-react";
import LegalPageLayout from "@/components/LegalPageLayout";
import SeoHead from "@/components/SeoHead";
import { Button } from "@/components/ui/button";

const SecurityTrust = () => {
  return (
    <>
      <SeoHead
        title="Segurança da Informação, Arquitetura & Conformidade LGPD | TalentPass"
        description="Central de Segurança e Confiança (Trust Center) do TalentPass: criptografia TLS 1.3 e AES-256, CSP estrita, isolamento RLS, sigilo LGPD e requisitos de rede para TI e firewalls corporativos (Zscaler, Fortinet, Palo Alto)."
        canonicalPath="/seguranca"
      />
      <LegalPageLayout
        title="Segurança da Informação, Privacidade & Compliance Corporativo"
        lastUpdated="31 de dezembro de 2026"
      >
        <div className="not-prose mb-10 rounded-3xl border border-primary/20 bg-secondary/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-4 w-4" />
            <span>Trust Center B2B • TI, Cibersegurança &amp; DPO</span>
          </div>
          <p className="mt-3 text-base leading-relaxed text-foreground sm:text-lg">
            O <strong>TalentPass</strong> (operado por <strong>Finhouse — CNPJ 60.806.192/0001-50</strong>) foi
            projetado sob arquitetura <em>Privacy &amp; Security by Design</em> para atender às exigências de
            governança, Segurança da Informação, firewalls corporativos (Zscaler, Fortinet, Palo Alto, Cisco Umbrella) e
            proteção de dados (LGPD — Lei nº 13.709/2018) de empresas brasileiras.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: GlobeLock, label: "Criptografia em Trânsito", value: "HTTPS / TLS 1.3 + HSTS Preload" },
              { icon: Lock, label: "Criptografia em Repouso", value: "AES-256 + Isolamento RLS" },
              { icon: EyeOff, label: "Sigilo RH × Colaborador", value: "100% Anonimizado (LGPD)" },
              { icon: FileCheck2, label: "Política Pública RFC 9116", value: "/.well-known/security.txt" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
                <item.icon className="h-5 w-5 text-primary" />
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </div>
                <div className="mt-0.5 text-sm font-bold text-foreground">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">1. Blindagem de Aplicação Web e Cabeçalhos HTTP</h2>
          <p className="mb-4">
            Toda comunicação com <code>https://talentpass.com.br</code> aplica políticas estritas de defesa em
            profundidade verificáveis publicamente por scanners de segurança e Secure Web Gateways (SWG):
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Strict-Transport-Security (HSTS Preload):</strong> Força conexões exclusivamente via HTTPS com{" "}
              <code>max-age=63072000; includeSubDomains; preload</code>, impedindo ataques de downgrade SSL/TLS.
            </li>
            <li>
              <strong>Content-Security-Policy (CSP) Restritiva:</strong> Lista branca explícita de origens confiáveis,
              bloqueando injeção de scripts externos não autorizados (XSS), <code>object-src &apos;none&apos;</code> e{" "}
              <code>base-uri &apos;self&apos;</code>.
            </li>
            <li>
              <strong>Proteção Anti-Clickjacking &amp; Isolamento Cross-Origin:</strong> Cabeçalhos{" "}
              <code>X-Frame-Options: DENY</code>, <code>frame-ancestors &apos;none&apos;</code>,{" "}
              <code>Cross-Origin-Opener-Policy: same-origin</code> e <code>X-Content-Type-Options: nosniff</code>.
            </li>
            <li>
              <strong>Permissions-Policy Minimizada:</strong> Bloqueio explícito no navegador de APIs sensíveis não
              utilizadas (câmera, microfone, geolocalização, USB, pagamento nativo e tópicos de rastreamento
              publicitário).
            </li>
            <li>
              <strong>Zero Ad-Trackers:</strong> Não utilizamos pixels publicitários invasivos, redes de anúncios ou
              venda de dados comportamentais.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">
            2. Isolamento Criptográfico e Sigilo Absoluto entre Colaborador e RH
          </h2>
          <p className="mb-4">
            A confiança do colaborador depende da garantia técnica — e não apenas contratual — de que sua vida
            financeira pessoal jamais será exposta ao empregador:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Row-Level Security (RLS) no Banco de Dados:</strong> Políticas nativas no nível do motor
              PostgreSQL garantem que registros individuais de planejamento financeiro, metas e simulações previdenciárias
              só possam ser lidos pelo token autenticado do próprio titular.
            </li>
            <li>
              <strong>Visão Agregada para o RH:</strong> O painel do gestor de RH exibe exclusivamente indicadores
              estatísticos agregados de adesão e documentação institucional para o Programa de Gerenciamento de Riscos
              (PGR / NR-1 e Lei 14.831/2024).
            </li>
            <li>
              <strong>Autenticação Segura:</strong> Senhas protegidas com hashing criptográfico adaptativo (bcrypt),
              tokens JWT de curta duração com renovação automática segura e suporte a recuperação autenticada.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">
            3. Guia Técnico para Equipes de TI, Redes Corporativas e Zscaler (Allowlist)
          </h2>
          <p className="mb-4">
            Caso sua organização utilize inspeção SSL ou filtragem por categoria em gateways corporativos (como{" "}
            <strong>Zscaler Internet Access — ZIA</strong>, Fortinet FortiGuard, Palo Alto URL Filtering, Netskope ou
            Cisco Umbrella), seguem os parâmetros técnicos oficiais para homologação e liberação (Allowlist):
          </p>
          <div className="not-prose my-5 rounded-2xl border border-border bg-card p-5 text-sm">
            <div className="mb-3 flex items-center gap-2 font-bold text-foreground">
              <Server className="h-4 w-4 text-primary" />
              <span>Parâmetros de Rede &amp; Categorização SWG</span>
            </div>
            <ul className="space-y-2.5 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="text-foreground">Domínio Principal da Aplicação:</strong>{" "}
                  <code>talentpass.com.br</code> (HTTPS porta TCP <code>443</code>, hospedado na rede global Vercel Edge
                  com certificado TLS público válido).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="text-foreground">API de Autenticação e Dados Criptografados:</strong>{" "}
                  <code>tpwafkhuetbrdlykyegy.supabase.co</code> (HTTPS/WSS porta TCP <code>443</code>, AWS TLS 1.3).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="text-foreground">Categoria Recomendada (Zscaler / SWG):</strong>{" "}
                  <em>Business Services / Human Resources / Corporate Wellness SaaS</em>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="text-foreground">Arquivo RFC 9116 (Security Disclosure):</strong>{" "}
                  <a
                    href="/.well-known/security.txt"
                    className="font-medium text-primary underline hover:no-underline"
                  >
                    https://talentpass.com.br/.well-known/security.txt
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">4. Governança Jurídica, LGPD e Reporte Responsável</h2>
          <p className="mb-4">
            Mantemos transparência integral sobre nossas práticas legais e canais diretos para equipes de Compliance,
            Jurídico, DPO e pesquisadores de segurança:
          </p>
          <div className="not-prose rounded-2xl border border-border bg-card p-5 text-sm space-y-2">
            <div className="flex items-center gap-2 font-bold text-foreground">
              <Building2 className="h-4 w-4 text-primary" />
              <span>Entidade Responsável &amp; Controladora da Plataforma</span>
            </div>
            <p className="text-muted-foreground">
              <strong>Razão Social / Mantenedora:</strong> Finhouse • <strong>CNPJ:</strong> 60.806.192/0001-50
            </p>
            <p className="text-muted-foreground">
              <strong>Canal de Segurança, TI &amp; Encarregado de Dados (LGPD):</strong>{" "}
              <a
                href="https://wa.me/5511955842951?text=Ol%C3%A1!%20Sou%20da%20equipe%20de%20TI%2FCompliance%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20de%20seguran%C3%A7a%20do%20TalentPass."
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Atendimento Oficial TI &amp; DPO — (11) 95584-2951
              </a>
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link to="/politica-de-privacidade">
                <Button variant="outline" size="sm" className="rounded-full">
                  Política de Privacidade (LGPD)
                </Button>
              </Link>
              <Link to="/termos-e-condicoes">
                <Button variant="outline" size="sm" className="rounded-full">
                  Termos e Condições de Uso
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm" className="rounded-full">
                  Ativar para o RH (R$ 0)
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </LegalPageLayout>
    </>
  );
};

export default SecurityTrust;
