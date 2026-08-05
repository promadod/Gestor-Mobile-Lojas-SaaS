import type { AssinaturaBloqueadaPayload } from '../types';
import { formatarDataBR, formatarMensalidade } from '../api/client';

type Props = {
  payload: AssinaturaBloqueadaPayload | null;
  onClose: () => void;
};

/** Modal de inadimplência — visual claro de pendência financeira (não parece erro técnico). */
export default function AssinaturaBloqueadaModal({ payload, onClose }: Props) {
  const loja = payload?.loja;
  const nomeLoja = loja?.nome || 'sua loja';
  const mensagem =
    payload?.erro ||
    `Olá, ${nomeLoja}. Identificamos uma pendência na sua assinatura. Para continuar usando o sistema, regularize sua conta.`;
  const linkPagamento = (loja?.link_pagamento_atual || '').trim();
  const whatsappMsg = encodeURIComponent(`Olá, quero liberar meu sistema ${nomeLoja}`);

  return (
    <div
      className="bloqueio-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bloqueio-titulo"
    >
      <button
        type="button"
        className="bloqueio-backdrop"
        aria-label="Fechar"
        onClick={onClose}
      />

      <div className="bloqueio-modal">
        <div className="bloqueio-icon-wrap" aria-hidden>
          <div className="bloqueio-icon">
            {/* Aviso + fatura (pendência financeira) */}
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <path
                d="M32 8L58 54H6L32 8Z"
                fill="currentColor"
                opacity="0.2"
              />
              <path
                d="M32 12L54 52H10L32 12Z"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect x="26" y="28" width="12" height="3.5" rx="1" fill="currentColor" />
              <circle cx="32" cy="42" r="2.2" fill="currentColor" />
            </svg>
          </div>
          <span className="bloqueio-badge">Inadimplência</span>
        </div>

        <h1 id="bloqueio-titulo">Pagamento pendente</h1>
        <p className="bloqueio-msg">{mensagem}</p>

        {(loja?.data_vencimento || loja?.valor_mensalidade) && (
          <div className="bloqueio-fatura">
            <div className="bloqueio-fatura-row">
              <span>Vencimento:</span>
              <span className="bloqueio-venc">
                {formatarDataBR(loja?.data_vencimento)}
              </span>
            </div>
            <div className="bloqueio-fatura-row">
              <span>Valor:</span>
              <span className="bloqueio-valor">
                {formatarMensalidade(loja?.valor_mensalidade)}
              </span>
            </div>
          </div>
        )}

        {linkPagamento ? (
          <a
            href={linkPagamento}
            target="_blank"
            rel="noopener noreferrer"
            className="bloqueio-btn-pay"
          >
            Pagar com Pix
          </a>
        ) : (
          <a
            href={`https://wa.me/?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bloqueio-btn-pay bloqueio-btn-wa"
          >
            Solicitar liberação
          </a>
        )}

        <button type="button" className="bloqueio-logout" onClick={onClose}>
          Entendi, voltar ao login
        </button>
      </div>
    </div>
  );
}
