-- =====================================================
-- TALENTPASS BETA 2.0 - SAÚDE FINANCEIRA & MARKETPLACE
-- Modelo Custo R$ 0 para RH (Adequação NR-1 / Lei 14.831)
-- Execute este SQL no SQL Editor do Supabase
-- =====================================================

-- 1. Garantir que novas empresas (RH) já nasçam ativas (Custo Zero)
alter table public.profiles
  alter column status set default 'active';

update public.profiles
  set status = 'active'
  where status is null or lower(status) = 'trial';

-- 2. Tabela privada de Raio-X / Check-up Financeiro do Colaborador (100% LGPD)
create table if not exists public.financial_checkups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade unique,
  monthly_income numeric(12,2) not null default 5000,
  expensive_debt_amount numeric(12,2) not null default 0,
  has_expensive_debt boolean not null default false,
  has_emergency_fund boolean not null default false,
  wants_real_estate boolean not null default false,
  has_dependents_uninsured boolean not null default false,
  invests_monthly boolean not null default false,
  stress_level integer not null default 3 check (stress_level between 1 and 5),
  health_score integer not null default 50 check (health_score between 0 and 100),
  primary_goal text not null default 'organizar_orcamento',
  updated_at timestamptz not null default now()
);

alter table public.financial_checkups enable row level security;

-- Somente o próprio colaborador vê ou altera seus dados individuais (RH NUNCA acessa linhas individuais)
drop policy if exists "Users manage own financial checkup" on public.financial_checkups;
create policy "Users manage own financial checkup"
  on public.financial_checkups
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Tabela de Leads de Produtos Financeiros (Motor de Receita TalentPass)
create table if not exists public.product_leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  user_name text,
  user_email text,
  user_phone text,
  company_name text,
  product_category text not null check (
    product_category in ('consignado', 'imobiliario', 'seguros', 'investimentos', 'consultoria')
  ),
  product_title text not null,
  simulated_amount numeric(14,2),
  estimated_commission numeric(12,2) default 0,
  diagnostic_score integer,
  notes text,
  status text not null default 'novo' check (status in ('novo', 'em_atendimento', 'convertido', 'arquivado')),
  created_at timestamptz not null default now()
);

alter table public.product_leads enable row level security;

drop policy if exists "Authenticated users can insert product leads" on public.product_leads;
create policy "Authenticated users can insert product leads"
  on public.product_leads
  for insert
  to authenticated
  with check (auth.uid() = user_id or user_id is null);

drop policy if exists "Users can view own product leads" on public.product_leads;
create policy "Users can view own product leads"
  on public.product_leads
  for select
  to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins manage all product leads" on public.product_leads;
create policy "Admins manage all product leads"
  on public.product_leads
  for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- 4. Função RPC agregada e anônima para o Portal do RH (Evidência NR-1 / LGPD)
create or replace function public.get_company_wellness_summary(_manager_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  total_invited integer;
  total_checkups integer;
  avg_score numeric;
  avg_stress numeric;
  debt_focus_count integer;
begin
  select count(*) into total_invited
  from public.employees
  where manager_id = _manager_id;

  select
    count(*),
    coalesce(round(avg(fc.health_score)), 0),
    coalesce(round(avg(fc.stress_level)::numeric, 1), 0),
    count(*) filter (where fc.has_expensive_debt = true)
  into total_checkups, avg_score, avg_stress, debt_focus_count
  from public.financial_checkups fc
  inner join public.employees e on e.employee_id = fc.user_id
  where e.manager_id = _manager_id;

  -- Trava LGPD de anonimato: só retorna médias se houver >= 3 respondentes
  if total_checkups < 3 then
    return jsonb_build_object(
      'total_invited', total_invited,
      'total_checkups', total_checkups,
      'anonymity_locked', true,
      'avg_score', null,
      'avg_stress', null,
      'debt_focus_pct', null
    );
  end if;

  return jsonb_build_object(
    'total_invited', total_invited,
    'total_checkups', total_checkups,
    'anonymity_locked', false,
    'avg_score', avg_score,
    'avg_stress', avg_stress,
    'debt_focus_pct', round((debt_focus_count::numeric / total_checkups::numeric) * 100)
  );
end;
$$;
