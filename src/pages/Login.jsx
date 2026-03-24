import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { ShoppingCart, User, Lock, CheckCircle, ArrowRight, Store, BarChart3, Fingerprint } from 'lucide-react';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(username, password);
      // Wait a moment for auth context to update
      setTimeout(() => navigate('/'), 100);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] flex text-white overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Left side: Premium Branding & Graphics */}
      <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 bg-[#0a0b0e] border-r border-white/5">
        {/* Abstract Background Elements */}
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[60%] h-[60%] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50 pointer-events-none"></div>

        <div className="relative z-10 flex items-center space-x-4">
          <img src={logo} alt="Cey-POS Logo" className="h-10 sm:h-12 object-contain bg-white rounded-xl p-1 shadow-lg shadow-blue-500/20 border border-white/10" />
          <span className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Cey-POS
          </span>
        </div>

        <div className="relative z-10 max-w-xl mt-auto mb-20 pointer-events-none">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6 backdrop-blur-md">
            Version 2.0 Available
          </div>
          <h1 className="text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500">
            Elevate your <br/> retail experience.
          </h1>
          <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-md">
            The next-generation point of sale system designed to power your business growth with real-time insights and seamless transactions.
          </p>
          
          <div className="grid grid-cols-2 gap-6 max-w-lg">
            <div className="flex flex-col space-y-2">
              <div className="bg-white/5 p-3 rounded-xl w-fit border border-white/5 backdrop-blur-sm">
                <Store className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-200">Multi-Store</h3>
              <p className="text-sm text-gray-500">Manage all your locations seamlessly</p>
            </div>
            <div className="flex flex-col space-y-2">
              <div className="bg-white/5 p-3 rounded-xl w-fit border border-white/5 backdrop-blur-sm">
                <BarChart3 className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="font-semibold text-gray-200">Analytics</h3>
              <p className="text-sm text-gray-500">Real-time insights and reports</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-8 sm:p-12 lg:p-16 relative">
        <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-blue-900/5 to-transparent pointer-events-none"></div>
        
        <div className="w-full max-w-[420px] relative z-10">
          <div className="lg:hidden flex items-center justify-center space-x-3 mb-10">
            <img src={logo} alt="Cey-POS Logo" className="h-12 object-contain bg-white rounded-xl p-1 shadow-lg shadow-blue-500/20" />
            <span className="text-3xl font-extrabold tracking-tight text-white">
              Cey-POS
            </span>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-3">Welcome Back</h2>
            <p className="text-gray-400 text-sm">Enter your administrative credentials to access the system dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5 opacity-80" />
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}

            <div className="space-y-5">
              <div className="relative group">
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1 transition-colors group-focus-within:text-blue-400">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3.5 bg-[#15181e] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 focus:bg-[#1a1d24] transition-all sm:text-sm shadow-inner"
                    placeholder="Enter your username"
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1 transition-colors group-focus-within:text-blue-400">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3.5 bg-[#15181e] border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 focus:bg-[#1a1d24] transition-all sm:text-sm shadow-inner"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 bg-[#15181e] border-gray-700 rounded text-blue-500 focus:ring-blue-500 focus:ring-offset-0 focus:ring-offset-[#0f1115]"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400 cursor-pointer">
                  Remember me
                </label>
              </div>
              <button type="button" className="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full group flex justify-center items-center py-4 px-4 border border-transparent rounded-xl text-sm font-bold text-white overflow-hidden transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0f1115]
                ${loading 
                  ? 'bg-blue-600/50 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transform hover:-translate-y-0.5 active:translate-y-0'
                }`}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Authenticating...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center w-full">
                  <span>Sign In</span>
                  <ArrowRight className="ml-2 h-4 w-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </button>
            <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-500">
              <Fingerprint className="w-4 h-4" />
              <span>Secure Encrypted Connection</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
