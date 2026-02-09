'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, AlertCircle, Send, Loader2 } from 'lucide-react';

type RejectionModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (reason: string) => void;
    isUpdating: boolean;
    registrantName: string;
};

const SUGGESTED_REASONS = [
    'Data tidak sesuai KTP',
    'Dokumen KTP tidak jelas / kabur',
    'NIK tidak valid atau sudah terdaftar',
    'Domisili di luar wilayah jangkauan',
    'Anggota keluarga melebihi kuota',
    'Double registrasi'
];

export default function RejectionModal({ isOpen, onClose, onConfirm, isUpdating, registrantName }: RejectionModalProps) {
    const [reason, setReason] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!reason.trim()) return;
        onConfirm(reason);
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 overflow-hidden">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden relative z-10 border border-slate-100"
            >
                <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center shadow-sm">
                                <AlertCircle size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tight">Tolak Pendaftaran</h3>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">Berani Mudik SULTENG 2026</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 mb-6">
                        <p className="text-[11px] font-bold text-red-600 leading-relaxed">
                            Anda akan menolak pendaftaran atas nama <span className="font-black underline">{registrantName}</span>.
                            Mohon berikan alasan yang jelas agar pendaftar dapat melakukan koreksi.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Alasan Penolakan (Wajib)</label>
                            <textarea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                required
                                rows={4}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2x border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all resize-none placeholder:text-slate-300"
                                placeholder="Tulis alasan penolakan di sini..."
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {SUGGESTED_REASONS.map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setReason(r)}
                                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full text-[10px] font-bold transition-all active:scale-95"
                                >
                                    {r}
                                </button>
                            ))}
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 py-4 rounded-2xl font-black text-slate-400 text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={isUpdating || !reason.trim()}
                                className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-200 flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isUpdating ? (
                                    <Loader2 className="animate-spin" size={18} />
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Konfirmasi Tolak
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}
