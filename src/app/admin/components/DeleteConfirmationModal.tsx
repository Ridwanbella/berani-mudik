'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, X, Loader2, AlertCircle } from 'lucide-react';

type DeleteConfirmationModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void>;
    title: string;
    description: string;
};

export default function DeleteConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    description
}: DeleteConfirmationModalProps) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleConfirm = async () => {
        setIsDeleting(true);
        try {
            await onConfirm();
        } finally {
            setIsDeleting(false);
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    {/* Backdrop with enhanced blur */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-white w-full max-w-md overflow-hidden"
                    >
                        {/* Red Accent Bar at Top */}
                        <div className="h-2 w-full bg-gradient-to-r from-red-500 via-orange-500 to-red-600" />

                        <div className="p-10 pt-12 text-center">
                            {/* Animated Icon Container */}
                            <motion.div
                                initial={{ y: -10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                                className="relative w-24 h-24 mx-auto mb-8"
                            >
                                <div className="absolute inset-0 bg-red-100 rounded-[32px] rotate-6 animate-pulse opacity-50" />
                                <div className="absolute inset-0 bg-red-50 rounded-[32px] -rotate-3 border border-red-100" />
                                <div className="relative inset-0 w-full h-full flex items-center justify-center text-red-600">
                                    <Trash2 size={44} strokeWidth={1.5} />
                                </div>
                            </motion.div>

                            {/* Text Content */}
                            <div className="space-y-3">
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic">
                                    Konfirmasi Hapus
                                </h3>
                                <div className="space-y-4 px-2">
                                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                                        Anda akan menghapus data <span className="text-slate-900 font-black decoration-red-300 decoration-2 underline-offset-4 underline italic">"{title}"</span>.
                                    </p>
                                    <div className="bg-red-50/50 p-4 rounded-2xl border border-red-100/50 flex items-start gap-3 text-left">
                                        <AlertCircle className="text-red-500 mt-0.5 shrink-0" size={16} />
                                        <p className="text-[11px] text-red-700 font-bold leading-normal uppercase tracking-wide">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Interactive Actions */}
                            <div className="grid grid-cols-1 gap-3 mt-10">
                                <button
                                    onClick={handleConfirm}
                                    disabled={isDeleting}
                                    className="group relative w-full py-4.5 rounded-2xl bg-slate-900 text-white font-black overflow-hidden transition-all active:scale-95 disabled:opacity-70"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <span className="relative flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em]">
                                        {isDeleting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Memproses...
                                            </>
                                        ) : (
                                            <>
                                                <Trash2 size={16} />
                                                Hapus Permanen
                                            </>
                                        )}
                                    </span>
                                </button>

                                <button
                                    onClick={onClose}
                                    disabled={isDeleting}
                                    className="w-full py-4.5 rounded-2xl bg-white text-slate-400 font-black text-xs uppercase tracking-[0.2em] border-2 border-slate-50 hover:bg-slate-50 hover:text-slate-600 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    Batalkan
                                </button>
                            </div>
                        </div>

                        {/* Top Right Close */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all"
                        >
                            <X size={20} />
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
