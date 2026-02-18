'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Check, X, Eye, MapPin, Phone, Users, CreditCard,
    Loader2, Info, ChevronDown, ChevronUp, ShieldCheck,
    Clock, UserCheck, AlertTriangle
} from 'lucide-react';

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
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const formatDate = (date: any) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'short', year: 'numeric'
        });
    };

    const getInitials = (name: string) => name?.substring(0, 2).toUpperCase() || '??';

    const getGenderColor = (gender: string) =>
        gender === 'Laki-laki' ? 'text-blue-500 bg-blue-50' : 'text-pink-500 bg-pink-50';

    // --- Loading State ---
    if (loading) {
        return (
            <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-slate-100 shrink-0" />
                            <div className="flex-1 space-y-2">
                                <div className="h-4 bg-slate-100 rounded w-1/3" />
                                <div className="h-3 bg-slate-50 rounded w-1/4" />
                            </div>
                            <div className="flex gap-2">
                                <div className="w-24 h-9 bg-slate-100 rounded-xl" />
                                <div className="w-24 h-9 bg-slate-100 rounded-xl" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // --- Empty State ---
    if (registrants.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center"
            >
                <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-5 border border-green-100">
                    <ShieldCheck className="text-green-400" size={36} />
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Semua Bersih! 🎉</h3>
                <p className="text-slate-400 text-sm font-medium">Tidak ada pendaftar yang menunggu verifikasi saat ini.</p>
            </motion.div>
        );
    }

    return (
        <div className="space-y-3">
            {/* Summary bar */}
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                    <Clock size={14} className="text-amber-500" />
                    <span><span className="text-slate-900 font-black">{totalRegistrants}</span> pendaftar menunggu verifikasi</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    <Info size={12} className="text-blue-400" />
                    Klik baris untuk detail
                </div>
            </div>

            {/* Desktop Table */}
            <div className="hidden lg:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                            {['#', 'Pendaftar Utama', 'Kontak', 'Tujuan', 'Anggota', 'KTP', 'Aksi'].map(h => (
                                <th key={h} className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        <AnimatePresence mode="popLayout">
                            {registrants.map((row: any, index: number) => (
                                <motion.tr
                                    layout
                                    key={row.id}
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -30, transition: { duration: 0.2 } }}
                                    transition={{ delay: index * 0.04 }}
                                    onMouseEnter={() => setHoveredId(row.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                    className={`group transition-all duration-150 ${hoveredId === row.id ? 'bg-blue-50/40' : index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}
                                >
                                    {/* No */}
                                    <td className="px-5 py-4">
                                        <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center font-black text-xs text-slate-500 group-hover:text-blue-700 transition-all">
                                            {(currentPage - 1) * 10 + index + 1}
                                        </div>
                                    </td>

                                    {/* Pendaftar Utama */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-black text-sm shadow-sm shadow-blue-200 shrink-0">
                                                {getInitials(row.nama)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-black text-slate-900 truncate group-hover:text-blue-700 transition-colors uppercase">
                                                    {row.nama}
                                                </p>
                                                <p className="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center gap-1">
                                                    <CreditCard size={9} />
                                                    {row.nik}
                                                </p>
                                                <span className="inline-block text-[9px] font-mono font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded mt-0.5">
                                                    {row.bookingCode || '-'}
                                                </span>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Kontak */}
                                    <td className="px-5 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                                                <span className="text-xs font-bold text-green-700">{row.phone}</span>
                                            </div>
                                            <p className="text-[10px] text-slate-400 font-medium">
                                                {row.tempat_lahir || '-'}, {formatDate(row.tanggal_lahir)}
                                            </p>
                                            <span className={`inline-block text-[10px] font-black px-2 py-0.5 rounded-full ${getGenderColor(row.jenisKelamin)}`}>
                                                {row.jenisKelamin === 'Laki-laki' ? '♂ Laki-laki' : '♀ Perempuan'}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Tujuan */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin size={13} className="text-red-500 shrink-0" />
                                            <span className="text-xs font-bold text-slate-700 uppercase">{row.tujuan}</span>
                                        </div>
                                        {row.alamat_saat_ini && (
                                            <p className="text-[10px] text-slate-400 mt-1 line-clamp-1 max-w-[140px] italic">
                                                {row.alamat_saat_ini}
                                            </p>
                                        )}
                                    </td>

                                    {/* Anggota Keluarga */}
                                    <td className="px-5 py-4">
                                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-black text-xs ${(row.passengerCount || 1) > 1 ? 'bg-purple-50 text-purple-700 border border-purple-100' : 'bg-slate-100 text-slate-500'}`}>
                                            <Users size={12} />
                                            {row.passengerCount || 1} Orang
                                        </div>
                                    </td>

                                    {/* KTP Preview */}
                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() => onViewKtp(row)}
                                            className="relative w-12 h-8 rounded-lg bg-slate-800 overflow-hidden ring-1 ring-slate-200 hover:ring-blue-500 hover:scale-105 transition-all shadow-sm group/ktp"
                                            title="Lihat KTP"
                                        >
                                            {row.ktpUrl ? (
                                                <img src={row.ktpUrl} alt="KTP" className="w-full h-full object-cover opacity-70 group-hover/ktp:opacity-100 transition-opacity" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Eye size={12} className="text-slate-400" />
                                                </div>
                                            )}
                                        </button>
                                    </td>

                                    {/* Aksi */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => onApprove(row)}
                                                className="flex items-center gap-1.5 px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-black rounded-xl transition-all shadow-sm shadow-green-200"
                                                title="Setujui"
                                            >
                                                <Check size={13} strokeWidth={3} />
                                                <span className="hidden xl:inline">Setujui</span>
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => onReject(row)}
                                                className="flex items-center gap-1.5 px-3 py-2 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-black rounded-xl transition-all border border-red-100 hover:border-red-600"
                                                title="Tolak"
                                            >
                                                <X size={13} strokeWidth={3} />
                                                <span className="hidden xl:inline">Tolak</span>
                                            </motion.button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>

                {/* Table Footer */}
                <div className="px-5 py-3 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <UserCheck size={13} className="text-blue-500" />
                        Verifikasi pendaftar utama — anggota keluarga otomatis ikut
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold hidden sm:block">
                        {totalRegistrants} antrian
                    </p>
                </div>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-3">
                <AnimatePresence>
                    {registrants.map((row: any, index: number) => {
                        const isExpanded = expandedId === row.id;
                        const familyCount = (row.passengerCount || 1) - 1;

                        return (
                            <motion.div
                                key={row.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ delay: index * 0.05 }}
                                className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${isExpanded ? 'border-blue-200 shadow-blue-100/50' : 'border-slate-100'}`}
                            >
                                {/* Card Header — always visible */}
                                <div
                                    className="p-4 cursor-pointer"
                                    onClick={() => setExpandedId(isExpanded ? null : row.id)}
                                >
                                    <div className="flex items-start gap-3">
                                        {/* Avatar */}
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-black text-base shadow-sm shrink-0">
                                            {getInitials(row.nama)}
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <p className="font-black text-slate-900 text-sm truncate uppercase">{row.nama}</p>
                                                    <p className="text-[10px] text-slate-400 font-mono">{row.nik}</p>
                                                </div>
                                                <div className="flex items-center gap-1.5 shrink-0">
                                                    {familyCount > 0 && (
                                                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100 flex items-center gap-1">
                                                            <Users size={9} />+{familyCount}
                                                        </span>
                                                    )}
                                                    {isExpanded
                                                        ? <ChevronUp size={16} className="text-blue-500" />
                                                        : <ChevronDown size={16} className="text-slate-400" />
                                                    }
                                                </div>
                                            </div>

                                            {/* Quick info row */}
                                            <div className="flex items-center gap-3 mt-2 flex-wrap">
                                                <span className="text-[9px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                                    {row.bookingCode}
                                                </span>
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-red-600">
                                                    <MapPin size={9} />{row.tujuan}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Detail */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-3">
                                                {/* Detail grid */}
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="bg-slate-50 rounded-xl p-3">
                                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Kontak</p>
                                                        <p className="text-xs font-bold text-green-700 flex items-center gap-1">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
                                                            {row.phone}
                                                        </p>
                                                    </div>
                                                    <div className="bg-slate-50 rounded-xl p-3">
                                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Gender</p>
                                                        <p className={`text-xs font-black ${row.jenisKelamin === 'Laki-laki' ? 'text-blue-600' : 'text-pink-600'}`}>
                                                            {row.jenisKelamin === 'Laki-laki' ? '♂ Laki-laki' : '♀ Perempuan'}
                                                        </p>
                                                    </div>
                                                    <div className="bg-slate-50 rounded-xl p-3">
                                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">TTL</p>
                                                        <p className="text-xs font-bold text-slate-700">
                                                            {row.tempat_lahir || '-'}, {formatDate(row.tanggal_lahir)}
                                                        </p>
                                                    </div>
                                                    <div className="bg-slate-50 rounded-xl p-3">
                                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Rombongan</p>
                                                        <p className="text-xs font-black text-purple-700 flex items-center gap-1">
                                                            <Users size={11} />{row.passengerCount || 1} Orang
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* KTP Preview */}
                                                <button
                                                    onClick={() => onViewKtp(row)}
                                                    className="w-full h-20 bg-slate-800 rounded-xl overflow-hidden relative group/ktp border border-slate-200 hover:border-blue-400 transition-all"
                                                >
                                                    {row.ktpUrl ? (
                                                        <img src={row.ktpUrl} alt="KTP" className="w-full h-full object-cover opacity-70 group-hover/ktp:opacity-90 transition-opacity" />
                                                    ) : (
                                                        <div className="w-full h-full flex flex-col items-center justify-center gap-1">
                                                            <Eye size={20} className="text-slate-400" />
                                                            <p className="text-[10px] text-slate-400 font-bold">Lihat KTP</p>
                                                        </div>
                                                    )}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-2">
                                                        <span className="text-[9px] text-white font-bold uppercase tracking-widest">Tap untuk perbesar</span>
                                                    </div>
                                                </button>

                                                {/* Action Buttons */}
                                                <div className="grid grid-cols-2 gap-2 pt-1">
                                                    <motion.button
                                                        whileTap={{ scale: 0.97 }}
                                                        onClick={() => onApprove(row)}
                                                        className="py-3 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-sm shadow-green-200"
                                                    >
                                                        <Check size={16} strokeWidth={3} />
                                                        Setujui
                                                    </motion.button>
                                                    <motion.button
                                                        whileTap={{ scale: 0.97 }}
                                                        onClick={() => onReject(row)}
                                                        className="py-3 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-black rounded-xl text-sm transition-all flex items-center justify-center gap-2 border border-red-200 hover:border-red-600"
                                                    >
                                                        <X size={16} strokeWidth={3} />
                                                        Tolak
                                                    </motion.button>
                                                </div>

                                                {/* Info note */}
                                                <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
                                                    <AlertTriangle size={12} className="text-amber-500 shrink-0" />
                                                    <p className="text-[10px] text-amber-700 font-bold leading-tight">
                                                        Verifikasi ini berlaku untuk seluruh {row.passengerCount || 1} anggota rombongan.
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
}
