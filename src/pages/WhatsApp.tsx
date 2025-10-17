import { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle, XCircle, RefreshCw, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface WhatsAppStatus {
  base64?: string;
  connected?: boolean;
}

const WhatsApp = () => {
  const [status, setStatus] = useState<WhatsAppStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { logout, user } = useAuth();

  const checkConnection = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('https://n8n.alliasoft.com/webhook/nicktravelexperience/wpp');

      if (!response.ok) {
        throw new Error('Error al conectar con el servidor');
      }

      const data: WhatsAppStatus[] = await response.json();

      if (data && data.length > 0) {
        setStatus(data[0]);
        if (data[0].base64) {
          setError('WhatsApp no está conectado. Escanea el código QR.');
        }
      } else {
        setStatus({ connected: true });
      }
    } catch (err) {
      setStatus({ connected: true });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkConnection();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-full shadow-lg">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">WhatsApp Connection</h1>
                  <p className="text-emerald-200 text-sm mt-1">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg transition-all border border-red-400/30"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </div>

            <div className="space-y-6">
              {status?.connected && (
                <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                    <div>
                      <h3 className="text-xl font-semibold text-white">WhatsApp Conectado</h3>
                      <p className="text-emerald-200 text-sm mt-1">
                        Tu cuenta de WhatsApp está activa y lista para usar
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {status?.base64 && (
                <div className="bg-white/5 border border-white/20 rounded-xl p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <XCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        WhatsApp Desconectado
                      </h3>
                      <p className="text-amber-200 text-sm mb-4">
                        Escanea el código QR con tu teléfono para conectar WhatsApp
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 flex justify-center">
                    <img
                      src={status.base64}
                      alt="QR Code"
                      className="max-w-sm w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>

                  <div className="mt-4 bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
                    <p className="text-blue-200 text-sm">
                      <strong>Instrucciones:</strong>
                    </p>
                    <ol className="text-blue-200 text-sm mt-2 space-y-1 list-decimal list-inside">
                      <li>Abre WhatsApp en tu teléfono</li>
                      <li>Ve a Configuración → Dispositivos vinculados</li>
                      <li>Toca en "Vincular dispositivo"</li>
                      <li>Escanea este código QR</li>
                    </ol>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-amber-500/20 border border-amber-400/30 rounded-xl p-4">
                  <p className="text-amber-200 text-sm">{error}</p>
                </div>
              )}

              <button
                onClick={checkConnection}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-emerald-600 hover:to-green-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
              >
                <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Verificando conexión...' : 'Actualizar estado'}
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-emerald-200 text-sm">
              Nick Travel Experience © 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsApp;
