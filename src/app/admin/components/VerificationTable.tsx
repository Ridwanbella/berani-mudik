'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Eye, MapPin, Phone, Calendar, User, CreditCard, ExternalLink, Loader2, Info } from 'lucide-react';

type VerificationTableProps = {
    registrants: any[];
    loading: boolean;
    currentPage: number;
    totalRegistrants: number;
    onApprove: (registrant: any) => void;
    onReject: (registrant: any) => void;
    onViewKtp: (registrant: any) => void;
};

export default function VerificationTable({
    registrants,
    loading,
    currentPage,
    totalRegistrants,
    onApprove,
    onReject,
    onViewKtp
}: VerificationTableProps) {

    const formatDate = (date: any) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-pulse">
                <div className="p-12 flex flex-col items-center justify-center space-y-3">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Memuat Antrian...</p>
                </div>
            </div>
        );
    }

    if (registrants.length === 0) {
        return (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-16 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <Check className="text-slate-200" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">Antrian Kosong</h3>
                <p className="text-slate-500 text-xs mt-1">Belum ada pendaftar baru yang perlu diverifikasi.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-500">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                            {[
                                'No',
                                'Kode Booking',
                                'Nama Pendaftar',
                                'TTL / Gender',
                                'WhatsApp',
                                'Domisili',
                                'Tujuan',
                                'KTP',
                                'Aksi'
                            ].map((head) => (
                                <th key={head} className={`px-4 py-3 text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wide`}>
                                    {head}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                        <AnimatePresence mode='popLayout'>
                            {registrants.map((row: any, index: number) => (
                                <motion.tr
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    key={row.id}
                                    className={`group transition-colors hover:bg-blue-50/40 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/20'}`}
                                >
                                    <td className="px-4 py-3">
                                        <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center font-bold text-xs text-slate-500 group-hover:text-blue-700 transition-all">
                                            {(currentPage - 1) * 10 + index + 1}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="text-[10px] font-mono font-bold text-slate-700 border border-slate-200 bg-slate-50 px-2 py-0.5 rounded">
                                            {row.bookingCode || '-'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold text-xs shadow-sm shadow-blue-200">
                                                {row.nama.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-bold text-slate-900 truncate uppercase group-hover:text-blue-700 transition-colors">
                                                    {row.nama}
                                                </p>
                                                <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                                                    {row.nik}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="space-y-1">
                                            <p className="text-[11px] font-bold text-slate-700 leading-none">{row.tempat_lahir || '-'}</p>
                                            <div className="flex items-center gap-2">
                                                <p className="text-[10px] text-slate-500">{formatDate(row.tanggal_lahir)}</p>
                                                <span className={`text-[10px] font-black ${row.jenisKelamin === 'Laki-laki' ? 'text-blue-500' : 'text-pink-500'}`}>
                                                    {row.jenisKelamin === 'Laki-laki' ? '(L)' : '(P)'}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-1.5 px-2 py-1 bg-green-50 rounded-lg border border-green-100/50 w-fit">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-xs font-bold text-green-700">{row.phone}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="text-[10px] text-slate-500 font-medium leading-relaxed line-clamp-1 max-w-[140px] italic">
                                            {row.alamat_saat_ini || '-'}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-1.5 text-blue-700 font-bold">
                                            <MapPin size={12} className="text-red-500" />
                                            <span className="text-[10px] uppercase truncate max-w-[120px]">{row.tujuan}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <button
                                            onClick={() => onViewKtp(row)}
                                            className="w-10 h-7 rounded-md bg-slate-900 overflow-hidden group/ktp ring-1 ring-slate-200 hover:ring-blue-500 transition-all shadow-sm"
                                        >
                                            {row.ktpUrl ? (
                                                <img src={row.ktpUrl} alt="KTP" className="w-full h-full object-cover opacity-60 group-hover/ktp:scale-110 transition-transform" />
                                            ) : (
                                                <Eye size={12} className="text-white mx-auto" />
                                            )}
                                        </button>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-center gap-1">
                                            <button
                                                onClick={() => onApprove(row)}
                                                className="p-1.5 text-green-600 bg-green-50 hover:bg-green-600 hover:text-white rounded-lg transition-all shadow-sm border border-green-100 flex items-center justify-center"
                                                title="Setujui"
                                            >
                                                <Check size={14} strokeWidth={3} />
                                            </button>
                                            <button
                                                onClick={() => onReject(row)}
                                                className="p-1.5 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-lg transition-all shadow-sm border border-red-100 flex items-center justify-center"
                                                title="Tolak"
                                            >
                                                <X size={14} strokeWidth={3} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-slate-50/50 border-t border-slate-200 flex justify-between items-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Info size={14} className="text-blue-500" />
                    Total Menunggu Verifikasi: <span className="text-slate-900">{totalRegistrants}</span> Pendaftar
                </p>
                <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-slate-400 italic">
                    Gunakan aksi pada kolom sebelah kanan untuk memproses pendaftaran.
                </div>
            </div>
        </div>
    );
}
