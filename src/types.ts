export interface Loja {
  id: number;
  nome: string;
  nome_unidade: string;
}

export interface Kpis {
  faturamento_periodo: number;
  faturamento_hoje?: number;
  faturamento_ontem: number | null;
  variacao_pct: number | null;
  vendas_qtd: number;
  ticket_medio: number;
  fiado_aberto: number;
}

export interface GraficoDia {
  data: string;
  label: string;
  total: number;
}

export interface PorLoja {
  loja_id: number;
  nome: string;
  nome_unidade: string;
  total: number;
  qtd_vendas: number;
}

export interface PorPagamento {
  codigo: string;
  nome: string;
  total: number;
  qtd: number;
  cor?: string;
  icone?: string;
}

export interface RankingEntregador {
  entregador_id: number;
  nome: string;
  qtd_entregas: number;
  total_vendido: number;
}

export interface RankingBairro {
  bairro: string;
  qtd_pedidos: number;
  total: number;
}

export interface RankingRecompra {
  cliente_id: number;
  cliente: string;
  bairro: string;
  produto: string;
  dias_sem_compra: number;
  ultima_compra: string;
  whatsapp_link?: string;
}

export interface Financeiro {
  receitas_vendas: number;
  receitas_fiado: number;
  receitas_extras: number;
  total_receber: number;
  total_pagar: number;
  custo_mercadorias: number;
  saldo: number;
  lucro_liquido: number;
}

export interface Alertas {
  estoque_baixo: { nome: string; cheios: number; vazios?: number }[];
  entregas_pendentes: number;
}

export interface ResumoGestor {
  periodo: string;
  data_inicio: string;
  data_fim: string;
  loja_id: string;
  lojas: Loja[];
  kpis: Kpis;
  grafico_7_dias: GraficoDia[];
  por_loja: PorLoja[];
  por_pagamento: PorPagamento[];
  ranking_entregadores?: RankingEntregador[];
  ranking_bairros?: RankingBairro[];
  ranking_recompra?: RankingRecompra[];
  financeiro: Financeiro;
  alertas: Alertas;
}

export interface VendaResumo {
  id: number;
  data: string;
  cliente: string;
  loja: string;
  itens_resumo: string;
  total: number;
  status: string;
  status_label: string;
  forma_pagamento: string;
  eh_fiado: boolean;
}

export interface ClienteBairro {
  bairro: string;
  total: number;
  ativos: number;
  inativos: number;
  clientes: {
    id: number;
    nome: string;
    telefone: string;
    whatsapp: string;
    bairro: string;
    ultima_compra: string | null;
    status: string;
  }[];
}

export interface StatsClientes {
  total: number;
  ativos_30d: number;
  inativos_60d: number;
  por_bairro: ClienteBairro[];
  loja_id?: string;
}

export interface LoginResponse {
  token: string;
  user_id: number;
  email: string;
  nome: string;
  is_superuser: boolean;
  pode_gestor: boolean;
}

export type Periodo = 'hoje' | 'ontem' | '7d' | 'mes' | 'custom';

export interface ItemEstoqueGestor {
  id: number;
  nome: string;
  cheios: number;
  unidade: string;
  estoque_baixo: boolean;
  vazios?: number;
  controla_vasilhame_vazio?: boolean;
  loja?: string;
  loja_id?: number;
}

export interface EstoqueGestor {
  itens: ItemEstoqueGestor[];
  total_itens: number;
  itens_baixo: number;
  multi_loja: boolean;
  loja_id?: string;
}

/** Payload 403 quando a loja está bloqueada por assinatura (API Django). */
export interface LojaBloqueio {
  nome: string;
  data_vencimento: string | null;
  valor_mensalidade: string | null;
  link_pagamento_atual: string;
}

export interface AssinaturaBloqueadaPayload {
  erro?: string;
  assinatura_bloqueada: true;
  loja: LojaBloqueio;
}
