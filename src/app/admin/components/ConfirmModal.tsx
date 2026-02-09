'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, Loader2 } from 'lucide-react';

type ConfirmModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void>;
    title: string;
    description: string;
    variant?: 'danger' | 'success' | 'warning' | 'info';
    confirmText?: string;
    cancelText?: string;
};

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    variant = 'info',
    confirmText = 'Konfirmasi',
    cancelText = 'Batal'
}: ConfirmModalProps) {
    const [isLoading, setIsLoading] = useState(false);

    const getVariantStyles = () => {
        switch (variant) {
            case 'danger':
                return {
                    bg: 'bg-red-50',
                    accent: 'bg-red-500',
                    gradient: 'from-red-600 to-red-500',
                    text: 'text-red-600',
                    border: 'border-red-100',
                    icon: AlertCircle
                };
            case 'success':
                return {
                    bg: 'bg-green-50',
                    accent: 'bg-green-500',
                    gradient: 'from-green-600 to-green-500',
                    text: 'text-green-600',
                    border: 'border-green-100',
                    icon: CheckCircle2
                };
            case 'warning':
                return {
                    bg: 'bg-amber-50',
                    accent: 'bg-amber-500',
                    gradient: 'from-amber-600 to-amber-500',
                    text: 'text-amber-600',
                    border: 'border-amber-100',
                    icon: AlertCircle
                };
            default:
                return {
                    bg: 'bg-blue-50',
                    accent: 'bg-blue-500',
                    gradient: 'from-blue-600 to-blue-500',
                    text: 'text-blue-600',
                    border: 'border-blue-100',
                    icon: Info
                };
        }
    };

    const styles = getVariantStyles();
    const Icon = styles.icon;

    const handleConfirm = async () => {
        setIsLoading(true);
        try {
            await onConfirm();
        } finally {
            setIsLoading(false);
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-white w-full max-w-md overflow-hidden"
                    >
                        <div className={`h-2 w-full bg-gradient-to-r ${styles.gradient}`} />

                        <div className="p-10 pt-12 text-center">
                            <motion.div
                                initial={{ y: -10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                                className="relative w-24 h-24 mx-auto mb-8"
                            >
                                <div className={`absolute inset-0 ${styles.bg} rounded-[32px] rotate-6 animate-pulse opacity-50`} />
                                <div className={`absolute inset-0 ${styles.bg} rounded-[32px] -rotate-3 border ${styles.border}`} />
                                <div className={`relative inset-0 w-full h-full flex items-center justify-center ${styles.text}`}>
                                    <Icon size={44} strokeWidth={1.5} />
                                </div>
                            </motion.div>

                            <div className="space-y-3">
                                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic">
                                    {title}
                                </h3>
                                <p className="text-slate-500 text-sm leading-relaxed font-medium px-4">
                                    {description}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-3 mt-10">
                                <button
                                    onClick={handleConfirm}
                                    disabled={isLoading}
                                    className="group relative w-full py-4.5 rounded-2xl bg-slate-900 text-white font-black overflow-hidden transition-all active:scale-95 disabled:opacity-70"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r ${styles.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                    <span className="relative flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em]">
                                        {isLoading ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            confirmText
                                        )}
                                    </span>
                                </button>

                                <button
                                    onClick={onClose}
                                    disabled={isLoading}
                                    className="w-full py-4.5 rounded-2xl bg-white text-slate-400 font-black text-xs uppercase tracking-[0.2em] border-2 border-slate-50 hover:bg-slate-50 hover:text-slate-600 transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {cancelText}
                                </button>
                            </div>
                        </div>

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
