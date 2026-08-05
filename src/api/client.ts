import axios from 'axios';
import type {
  AssinaturaBloqueadaPayload,
  LoginResponse,
  LojaBloqueio,
  ResumoGestor,
  StatsClientes,
  VendaResumo,
  EstoqueGestor,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || '';
const BLOQUEIO_STORAGE_KEY = 'gestor_assinatura_bloqueada';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gestor_token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url || '';
    const data = error?.response?.data;

    if (status === 403 && data?.assinatura_bloqueada) {
      salvarBloqueioAssinatura(data as AssinaturaBloqueadaPayload);
      // Login trata a modal no próprio formulário (UX de inadimplência, não erro).
      if (url.includes('/api/login/')) {
        return Promise.reject(error);
      }
      logout();
      if (!window.location.pathname.startsWith('/assinatura-bloqueada')) {
        window.location.replace('/assinatura-bloqueada');
      }
      return Promise.reject(error);
    }

    if (status === 401 && !url.includes('/api/login/')) {
      logout();
      if (!window.location.pathname.startsWith('/login')) {
        window.location.replace('/login');
      }
    }
    return Promise.reject(error);
  },
);

export function salvarBloqueioAssinatura(payload: AssinaturaBloqueadaPayload) {
  try {
    sessionStorage.setItem(BLOQUEIO_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

export function getBloqueioAssinatura(): AssinaturaBloqueadaPayload | null {
  const raw = sessionStorage.getItem(BLOQUEIO_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AssinaturaBloqueadaPayload;
  } catch {
    return null;
  }
}

export function limparBloqueioAssinatura() {
  sessionStorage.removeItem(BLOQUEIO_STORAGE_KEY);
}

export function formatarDataBR(iso: string | null | undefined): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export function formatarMensalidade(valor: string | null | undefined): string {
  if (valor == null || valor === '') return '—';
  const n = Number(valor);
  if (Number.isNaN(n)) return `R$ ${valor}`;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/api/login/', { username, password });
  return data;
}

export interface ResumoParams {
  loja_id?: string;
  periodo?: string;
  data_inicio?: string;
  data_fim?: string;
  limite?: string;
}

export async function fetchResumo(params: ResumoParams = {}): Promise<ResumoGestor> {
  const { data } = await api.get<ResumoGestor>('/api/gestor/resumo/', { params });
  return data;
}

export async function fetchVendas(params: ResumoParams = {}): Promise<{ vendas: VendaResumo[] }> {
  const { data } = await api.get('/api/gestor/vendas/', { params });
  return data;
}

export async function fetchClientes(params: ResumoParams = {}): Promise<StatsClientes> {
  const { data } = await api.get<StatsClientes>('/api/gestor/clientes/', { params });
  return data;
}

export async function fetchEstoque(params: ResumoParams = {}): Promise<EstoqueGestor> {
  const { data } = await api.get<EstoqueGestor>('/api/gestor/estoque/', { params });
  return data;
}

export async function fetchCampanha(
  publico: 'ativos' | 'inativos',
  params: ResumoParams = {},
): Promise<{ links: { nome: string; bairro: string; whatsapp_link: string }[]; desconto: number }> {
  const { data } = await api.get('/api/gestor/campanha/', {
    params: { ...params, publico },
  });
  return data;
}

export function logout() {
  localStorage.removeItem('gestor_token');
  localStorage.removeItem('gestor_user');
}

export function saveSession(token: string, user: LoginResponse) {
  localStorage.setItem('gestor_token', token);
  localStorage.setItem('gestor_user', JSON.stringify(user));
  limparBloqueioAssinatura();
}

export function getStoredUser(): LoginResponse | null {
  const raw = localStorage.getItem('gestor_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function isAuthError(err: unknown): boolean {
  return (
    !!err &&
    typeof err === 'object' &&
    'response' in err &&
    (err as { response?: { status?: number } }).response?.status === 401
  );
}

export function isAssinaturaBloqueadaError(err: unknown): boolean {
  if (!axios.isAxiosError(err) || !err.response) return false;
  const data = err.response.data as { assinatura_bloqueada?: boolean };
  return err.response.status === 403 && !!data?.assinatura_bloqueada;
}

export function lojaDoErroBloqueio(err: unknown): LojaBloqueio | null {
  if (!axios.isAxiosError(err) || !err.response?.data) return null;
  const data = err.response.data as AssinaturaBloqueadaPayload;
  return data.loja || null;
}
