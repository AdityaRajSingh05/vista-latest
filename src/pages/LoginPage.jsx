// NEW CODE 1 :-  RESPONSIVE
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import logo from '../assets/logo.png';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const { login, loading, error: authError } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // result will now be based on axios response from mock server
    const result = await login(formData.email, formData.password);
    console.log('Login result:', result);
    if (result.success) {
      // Route based on user role
      const userRole = result.user?.role || 'data_steward';
      console.log('User role for routing:', userRole);
      if (userRole === 'compliance_officer') {
        console.log('Navigating to governance page');
        navigate('/governance');
      } else {
        console.log('Navigating to data steward dashboard');
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f1f5f9] font-inter flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background patterns hidden on small mobile for performance */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none hidden sm:block"
        style={{ backgroundImage: `linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>
      </div>

      <div className="w-full max-w-[440px] z-10">
        <div className="text-center mb-6 md:mb-10">
          <img src={logo} alt="Datavista" className="h-24 mx-auto mb-6 object-contain" />
          {/* <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Welcome</h1>
          <p className="text-blue-800 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Datavista Catalog</p> */}
        </div>

        <div className="bg-white/95 backdrop-blur-sm border border-white rounded-[24px] md:rounded-[32px] shadow-2xl overflow-hidden">
          <form className="p-6 md:p-10 space-y-5 md:space-y-6" onSubmit={handleSubmit}>
            {authError && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs text-center font-bold">
                {authError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600" size={18} />
                <input
                  type="email" required placeholder="name@company.com"
                  className="w-full h-12 pl-12 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-all text-sm"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600" size={18} />
                <input
                  type={showPassword ? "text" : "password"} required placeholder="••••••••"
                  className="w-full h-12 pl-12 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-all text-sm"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-blue-600">
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-[#00a65a] hover:bg-emerald-600 text-white py-4 rounded-xl font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? "Authenticating..." : <>LogIn <FiArrowRight /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;