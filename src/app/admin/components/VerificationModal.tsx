'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, AlertCircle, MapPin, Check, Calendar, CreditCard, Loader2, Bus } from 'lucide-react';

type VerificationModalProps = {
    registrant: any;
    onClose: () => void;
    onVerify: (status: 'Approved' | 'Rejected') => void;
    isUpdating: boolean;
};

export default function VerificationModal({ registrant, onClose, onVerify, isUpdating }: VerificationModalProps) {
    if (!registrant) return null;

    const formatDate = (date: any) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const isApproved = registrant.status === 'Approved';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-[40px] shadow-2xl w-full max-w-5xl h-[90vh] md:h-auto md:max-h-[85vh] overflow-hidden relative z-10 flex flex-col md:flex-row border border-white/20"
            >
                {/* Left: KTP Viewer */}
                <div className="w-full md:w-1/2 bg-slate-950 flex flex-col relative h-[300px] md:h-auto">
                    <div className="absolute top-6 left-6 z-20 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                        Lampiran Identitas
                    </div>
                    <div className="flex-1 flex items-center justify-center p-8">
                        {registrant.ktpUrl ? (
                            <div className="w-full h-full flex items-center justify-center">
                                {registrant.ktpUrl.toLowerCase().endsWith('.pdf') ? (
                                    <div className="w-full h-full flex flex-col">
                                        <iframe src={`${registrant.ktpUrl}#toolbar=0`} className="w-full h-full rounded-2xl bg-white/5 shadow-2xl" />
                                        <a href={registrant.ktpUrl} target="_blank" rel="noopener noreferrer" className="mt-4 text-[10px] font-bold text-blue-400 text-center uppercase tracking-widest hover:text-white transition-colors">Buka Dokumen Penuh (Tab Baru)</a>
                                    </div>
                                ) : (
                                    <img src={registrant.ktpUrl} alt="KTP" className="max-w-full max-h-full object-contain rounded-xl shadow-2xl" />
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4 text-slate-700">
                                <AlertCircle size={64} className="opacity-20" />
                                <p className="font-black text-xs uppercase tracking-widest opacity-40">KTP Tidak Tersedia</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Validation Info */}
                <div className="w-full md:w-1/2 p-10 md:p-12 overflow-y-auto flex flex-col bg-white">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Panel Verifikasi</h3>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Sistem Validasi Mudik SULTENG</p>
                        </div>
                        <button onClick={onClose} className="p-2.5 hover:bg-slate-100 rounded-2xl text-slate-400 transition-all active:scale-95">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-8 flex-1">
                        {/* Bus Assignment Info (Only if Approved) */}
                        {isApproved && (
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-green-600 uppercase tracking-widest flex items-center gap-2">
                                    <Bus size={12} /> Informasi Armada & Kursi
                                </label>
                                <div className="bg-green-50 border border-green-100 p-6 rounded-3xl grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[9px] font-black text-green-400 uppercase tracking-widest mb-1">Armada / Bus</p>
                                        <p className="text-sm font-black text-green-900">{registrant.bus?.name || 'Bus Assigned'}</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-green-400 uppercase tracking-widest mb-1">Nomor Polisi</p>
                                        <p className="text-sm font-black text-green-900 font-mono italic">{registrant.bus?.nopol || '-'}</p>
                                    </div>
                                    <div className="col-span-2 pt-2 border-t border-green-200/50">
                                        <p className="text-[9px] font-black text-green-400 uppercase tracking-widest mb-1">Nomor Kursi</p>
                                        <p className="text-xl font-black text-green-900 tracking-tighter">KURSI {registrant.seatNumber || '-'}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Identity Block */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <CreditCard size={12} className="text-blue-500" /> Profil Identitas
                            </label>
                            <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-4">
                                <div>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Nama Lengkap</p>
                                    <p className="text-base font-black text-slate-900">{registrant.nama}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">NIK</p>
                                        <p className="text-xs font-black text-slate-700 font-mono tracking-wider">{registrant.nik}</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">WhatsApp</p>
                                        <p className="text-xs font-black text-slate-700">{registrant.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Jenis Kelamin</p>
                                        <p className="text-xs font-black text-slate-700">{registrant.jenisKelamin || '-'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Travel Block */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <MapPin size={12} className="text-blue-500" /> Detail Keberangkatan
                            </label>
                            <div className="bg-blue-50/30 p-6 rounded-3xl border border-blue-100 flex items-center gap-5">
                                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-200">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-0.5">Tujuan Akhir</p>
                                    <p className="text-lg font-black text-blue-900 tracking-tight">{registrant.tujuan}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Block */}
                    {!isApproved && (
                        <div className="mt-12 flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-100">
                            <button
                                onClick={() => onVerify('Rejected')}
                                disabled={isUpdating}
                                className="flex-1 py-4.5 rounded-2xl border-2 border-slate-50 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all active:scale-95 disabled:opacity-50"
                            >
                                Tolak Pendaftaran
                            </button>
                            <button
                                onClick={() => onVerify('Approved')}
                                disabled={isUpdating}
                                className="flex-[2] py-4.5 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl shadow-slate-900/10 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
                            >
                                {isUpdating ? <Loader2 size={16} className="animate-spin" /> : <><Check size={18} /> Setujui Berangkat</>}
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
