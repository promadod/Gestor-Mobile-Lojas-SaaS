import { useNavigate } from 'react-router-dom';
import {
  getBloqueioAssinatura,
  limparBloqueioAssinatura,
  logout,
} from '../api/client';
import AssinaturaBloqueadaModal from '../components/AssinaturaBloqueadaModal';

export default function AssinaturaBloqueadaPage() {
  const navigate = useNavigate();
  const payload = getBloqueioAssinatura();

  function handleClose() {
    logout();
    limparBloqueioAssinatura();
    navigate('/login', { replace: true });
  }

  return (
    <div className="bloqueio-screen">
      <AssinaturaBloqueadaModal payload={payload} onClose={handleClose} />
    </div>
  );
}
