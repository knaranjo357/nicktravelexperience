import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import WhatsApp from './pages/WhatsApp';

function App() {
  const [currentPath] = useState(window.location.pathname);

  return (
    <AuthProvider>
      {currentPath === '/wpp' ? (
        <ProtectedRoute>
          <WhatsApp />
        </ProtectedRoute>
      ) : (
        <ProtectedRoute>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 max-w-2xl w-full">
              <h1 className="text-4xl font-bold text-white mb-4">Nick Travel Experience</h1>
              <p className="text-blue-200 mb-6">Bienvenido al sistema</p>
              <div className="space-y-4">
                <a
                  href="/wpp"
                  className="block w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-emerald-600 hover:to-green-600 transition-all transform hover:scale-105 text-center shadow-lg"
                >
                  Ver WhatsApp Connection
                </a>
              </div>
            </div>
          </div>
        </ProtectedRoute>
      )}
    </AuthProvider>
  );
}

export default App;
