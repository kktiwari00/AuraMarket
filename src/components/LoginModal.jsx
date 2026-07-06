import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!isLoginTab && !formData.name) {
      newErrors.name = "Name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const userPayload = {
        name: isLoginTab ? formData.email.split('@')[0].toUpperCase() : formData.name,
        email: formData.email
      };
      localStorage.setItem('user', JSON.stringify(userPayload));
      onLoginSuccess(userPayload);
      onClose();
      // Reset form
      setFormData({ name: '', email: '', password: '' });
    }, 1500); // Simulate network latency
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 p-8 z-10 animate-scale-in">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 mb-6">
          <button
            className={`flex-1 pb-3 text-lg font-semibold border-b-2 transition-all duration-300 ${
              isLoginTab 
                ? 'border-primary-500 text-primary-600 dark:text-primary-400' 
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
            onClick={() => { setIsLoginTab(true); setErrors({}); }}
          >
            Sign In
          </button>
          <button
            className={`flex-1 pb-3 text-lg font-semibold border-b-2 transition-all duration-300 ${
              !isLoginTab 
                ? 'border-primary-500 text-primary-600 dark:text-primary-400' 
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
            onClick={() => { setIsLoginTab(false); setErrors({}); }}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {isLoginTab ? "Welcome Back!" : "Create an Account"}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              {isLoginTab ? "Enter your credentials to continue shopping." : "Join us to enjoy premium e-commerce services."}
            </p>
          </div>

          {/* Name Field (Sign Up Only) */}
          {!isLoginTab && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4.5 w-4.5" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                    errors.name 
                      ? 'border-red-400 focus:border-red-500' 
                      : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                  }`}
                />
              </div>
              {errors.name && <p className="text-[11px] text-red-500 font-medium">{errors.name}</p>}
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                  errors.email 
                    ? 'border-red-400 focus:border-red-500' 
                    : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                }`}
              />
            </div>
            {errors.email && <p className="text-[11px] text-red-500 font-medium">{errors.email}</p>}
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Password</label>
              {isLoginTab && (
                <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-[11px] font-semibold text-primary-500 hover:underline">
                  Forgot?
                </a>
              )}
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-4.5 w-4.5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`w-full pl-11 pr-11 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                  errors.password 
                    ? 'border-red-400 focus:border-red-500' 
                    : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
            {errors.password && <p className="text-[11px] text-red-500 font-medium">{errors.password}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-semibold py-3.5 px-4 rounded-2xl shadow-lg shadow-primary-500/25 transition-all active:scale-[0.98] flex justify-center items-center gap-2 mt-6 disabled:opacity-80"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              isLoginTab ? "Sign In" : "Create Account"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
