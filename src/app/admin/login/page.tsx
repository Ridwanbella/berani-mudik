'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bus, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { loginAdmin, checkAuth } from '@/actions/auth';

export default function AdminLogin() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Redirect if already logged in
    useEffect(() => {
        const verify = async () => {
            const isAuth = await checkAuth();
            if (isAuth) router.push('/admin/dashboard');
        };
        verify();
    }, [router]);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const result = await loginAdmin(formData);

        if (result.success) {
            router.push('/admin/dashboard');
        } else {
            setError(result.error || 'Terjadi kesalahan');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4 font-sans">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[400px] bg-white rounded-[24px] shadow-2xl overflow-hidden relative z-10"
            >
                {/* 📘 NAVY BLUE HEADER (INTEGRATED) */}
                <div className="bg-[#1e3a8a] p-10 text-center text-white relative">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mx-auto mb-5 border border-white/20">
                        <Bus size={28} strokeWidth={2.5} />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight uppercase">Admin Portal</h1>
                    <p className="text-blue-200/80 text-[10px] mt-1.5 uppercase tracking-[0.2em] font-bold">Dishub Prov. Sulteng</p>

                    {/* 🛡️ AMBER BADGE (CENTERED) */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#f59e0b] text-[#78350f] px-3.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md">
                        Akses Terbatas
                    </div>
                </div>

                {/* 📝 FORM SECTION */}
                <form onSubmit={handleLogin} className="p-8 pt-10 space-y-5">
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl flex items-center gap-2 text-xs font-bold"
                            >
                                <AlertCircle size={14} /> {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Username</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors w-4 h-4" />
                            <input
                                name="username"
                                type="text"
                                className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 focus:bg-white transition-all text-sm font-medium text-slate-900 placeholder:text-slate-400"
                                placeholder="Masukkan username"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors w-4 h-4" />
                            <input
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                className="w-full pl-10 pr-10 py-3.5 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 focus:bg-white transition-all text-sm font-medium text-slate-900 placeholder:text-slate-400"
                                placeholder="Masukkan password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full h-12 bg-[#1e40af] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 active:scale-[0.98] ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-800'}`}
                        >
                            {loading ? (
                                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                'Masuk Sekarang'
                            )}
                        </button>
                    </div>

                    <p className="text-center text-slate-400 text-[10px] font-medium pt-2">
                        Lupa sandi? Hubungi Unit IT Dishub.
                    </p>
                </form>
            </motion.div>
        </div>
    );
}
