import { useNavigate } from 'react-router-dom';
import {
  formatarDataBR,
  formatarMensalidade,
  getBloqueioAssinatura,
  limparBloqueioAssinatura,
  logout,
} from '../api/client';

export default function AssinaturaBloqueadaPage() {
  const navigate = useNavigate();
  const payload = getBloqueioAssinatura();
  const loja = payload?.loja;
  const nomeLoja = loja?.nome || 'sua loja';
  const linkPagamento = (loja?.link_pagamento_atual || '').trim();
  const whatsappMsg = encodeURIComponent(
    `Olá, quero liberar meu sistema ${nomeLoja}`,
  );

  function handleSair() {
    logout();
    limparBloqueioAssinatura();
    navigate('/login', { replace: true });
  }

  return (
    <div className="bloqueio-screen">
      <div className="bloqueio-modal">
        <div className="bloqueio-icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor">
            <path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v9a2 2 0 002 2h12a2 2 0 002-2v-9a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm-3 8V6a3 3 0 116 0v3H9z" />
          </svg>
        </div>

        <h1>Sistema Bloqueado</h1>
        <p>
          Olá, <strong>{nomeLoja}</strong>. Identificamos uma pendência na sua
          assinatura. Para continuar usando o painel, regularize sua conta.
        </p>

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
            Solicitar Liberação
          </a>
        )}

        <button type="button" className="bloqueio-logout" onClick={handleSair}>
          Sair e tentar mais tarde
        </button>
      </div>
    </div>
  );
}
