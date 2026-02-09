'use client';

import React, { useRef } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { checkStatus } from '@/actions/check-status';
import Link from 'next/link';
import { ArrowLeft, Search, User, Users, MapPin, Calendar, Clock, CheckCircle2, XCircle, AlertCircle, Info, Download, Bus, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
        >
            {pending ? (
                <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Examining...
                </>
            ) : (
                <>
                    <Search size={20} />
                    Cek Status Pendaftaran
                </>
            )}
        </button>
    );
}

const initialState = {
    success: false,
    message: '',
    data: null as any
};

export default function CheckStatusPage() {
    const [state, formAction] = useActionState(checkStatus, initialState);
    const ticketRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans py-12 px-4 print:p-0 print:bg-white">
            {/* Navigation - Hidden on Print */}
            <div className="max-w-xl mx-auto print:hidden">
                <Link href="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors font-medium">
                    <ArrowLeft size={20} className="mr-2" />
                    Kembali ke Beranda
                </Link>
            </div>

            <div className="max-w-xl mx-auto print:max-w-none print:w-full">

                {/* Search Form - Hidden on Print */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 print:hidden mb-10"
                >
                    <div className="bg-slate-900 px-8 py-8 text-white text-center relative overflow-hidden">
                        <div className="relative z-10">
                            <h1 className="text-2xl font-bold mb-2">Cek Status Pendaftaran</h1>
                            <p className="text-slate-300 text-sm">Masukan Kode Booking untuk melihat e-Tiket Mudik.</p>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                    </div>

                    <div className="p-8">
                        <form action={formAction} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block">Kode Booking</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="kode_booking"
                                        placeholder="Contoh: BM26-1234"
                                        required
                                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 placeholder-slate-400 bg-slate-50 font-mono text-lg tracking-wider text-center"
                                    />
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
                                        <Search size={20} />
                                    </div>
                                </div>
                            </div>

                            <SubmitButton />
                        </form>
                    </div>
                </motion.div>

                {/* Error / Pending / Rejected Messages - Hidden on Print */}
                <div className="print:hidden">
                    <AnimatePresence mode="wait">
                        {state.message && !state.success && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-6 bg-red-50 text-red-600 p-4 rounded-xl flex items-start gap-3 border border-red-100 shadow-sm"
                            >
                                <AlertCircle className="shrink-0 mt-0.5" size={20} />
                                <p className="text-sm font-medium">{state.message}</p>
                            </motion.div>
                        )}

                        {state.success && state.data && state.data.status !== 'Approved' && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-8 text-center"
                            >
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${state.data.status === 'Rejected' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                                    }`}>
                                    {state.data.status === 'Rejected' ? <XCircle size={40} /> : <Clock size={40} />}
                                </div>
                                <h2 className={`text-2xl font-bold mb-2 ${state.data.status === 'Rejected' ? 'text-red-600' : 'text-amber-600'
                                    }`}>
                                    {state.data.status === 'Rejected' ? 'Pendaftaran Ditolak' : 'Menunggu Verifikasi'}
                                </h2>
                                <p className="text-slate-500 text-sm leading-relaxed max-w-sm mx-auto">
                                    {state.data.status === 'Rejected' ? (
                                        <>
                                            Mohon maaf, pendaftaran Anda tidak dapat kami proses secara detail.
                                            {/* @ts-ignore */}
                                            {state.data.rejectionReason && (
                                                <div className="mt-4 p-4 bg-red-50 text-red-700 border border-red-100 rounded-2xl font-bold italic shadow-sm flex items-start gap-2 justify-center">
                                                    <Info size={16} className="shrink-0 mt-0.5" />
                                                    {/* @ts-ignore */}
                                                    <span>Alasan: {state.data.rejectionReason}</span>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        "Pendaftaran Anda sedang dalam proses verifikasi oleh tim kami. Mohon cek status secara berkala dalam 1x24 jam."
                                    )}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* APPROVED TICKET - Visible on Print */}
                {state.success && state.data && state.data.status === 'Approved' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="print:block"
                    >
                        {/* Download Button - Hidden on Print */}
                        <div className="flex justify-end mb-4 print:hidden">
                            <button
                                onClick={handlePrint}
                                className="bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10"
                            >
                                <Download size={16} /> Unduh Tiket (PDF)
                            </button>
                        </div>

                        {/* TICKET UI */}
                        <div ref={ticketRef} className="bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 print:shadow-none print:border print:border-slate-300 w-full max-w-2xl mx-auto break-inside-avoid">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-6 md:p-8 relative overflow-hidden print:bg-slate-900 print:text-black">
                                <div className="flex justify-between items-start relative z-10">
                                    <div className="flex items-center gap-4">
                                        {/* Logo Placeholder */}
                                        <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                                            <Bus className="text-white" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-slate-300 mb-0.5">E-Tiket Resmi</p>
                                            <h1 className="text-xl md:text-2xl font-black italic tracking-tighter">BERANI MUDIK 2026</h1>
                                            <p className="text-xs text-slate-300">Provinsi Sulawesi Tengah</p>
                                        </div>
                                    </div>
                                    <div className="text-right hidden sm:block">
                                        <p className="text-[10px] uppercase tracking-widest text-slate-400">Kode Booking</p>
                                        <p className="text-2xl md:text-3xl font-mono font-bold tracking-widest text-white">{state.data.bookingCode}</p>
                                    </div>
                                </div>
                                {/* Mobile Booking Code */}
                                <div className="mt-6 pt-6 border-t border-white/10 sm:hidden">
                                    <p className="text-[10px] uppercase tracking-widest text-slate-400">Kode Booking</p>
                                    <p className="text-3xl font-mono font-bold tracking-widest text-white">{state.data.bookingCode}</p>
                                </div>
                            </div>

                            {/* Ticket Body */}
                            <div className="p-6 md:p-8 bg-white relative">
                                {/* Decor cutouts */}
                                <div className="absolute top-0 -left-3 w-6 h-6 bg-slate-50 rounded-full print:hidden" />
                                <div className="absolute top-0 -right-3 w-6 h-6 bg-slate-50 rounded-full print:hidden" />

                                {/* Main Journey Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Tujuan Perjalanan</p>
                                        <div className="flex items-start gap-3">
                                            <MapPin className="text-blue-600 mt-1" size={24} />
                                            <div>
                                                <p className="text-2xl font-bold text-slate-900">{state.data.tujuan}</p>
                                                <p className="text-sm text-slate-500">Sulawesi Tengah</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Jadwal Keberangkatan</p>
                                        <div className="flex items-start gap-3">
                                            <Calendar className="text-blue-600 mt-1" size={24} />
                                            <div>
                                                <p className="text-lg font-bold text-slate-900">
                                                    {state.data.event?.departureDate ? new Date(state.data.event.departureDate).toLocaleDateString('id-ID', {
                                                        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                                                    }) : 'Jadwal Menyusul'}
                                                </p>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                                                    <Clock size={14} />
                                                    {state.data.event?.departureDate ? new Date(state.data.event.departureDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WITA' : '--:--'}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bus Info Card */}
                                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 mb-8 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <Bus size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold uppercase">Armada Bus</p>
                                            <p className="font-bold text-slate-900 text-lg">{state.data.bus?.name || 'Belum Ditentukan'}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-500 font-bold uppercase">Plat Nomor</p>
                                        <p className="font-mono font-bold text-slate-900">{state.data.bus?.nopol || '---'}</p>
                                    </div>
                                </div>

                                {/* Passengers List */}
                                <div className="border-t border-slate-100 pt-6">
                                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-4 flex items-center gap-2">
                                        <Users size={14} /> Daftar Penumpang ({1 + (state.data.groupMembers?.length || 0)} Orang)
                                    </p>

                                    <div className="space-y-3">
                                        {/* Main Passenger */}
                                        <div className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm uppercase">{state.data.nama} <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded ml-2">UTAMA</span></p>
                                                <p className="text-xs text-slate-400 font-mono mt-0.5">{state.data.nik}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Approved</span>
                                            </div>
                                        </div>

                                        {/* Group Members */}
                                        {state.data.groupMembers?.map((member: any, idx: number) => (
                                            <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                                                <div>
                                                    <p className="font-bold text-slate-700 text-sm uppercase">{member.nama}</p>
                                                    <p className="text-xs text-slate-400 font-mono mt-0.5">{member.nik}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className={`text-xs font-bold px-2 py-1 rounded ${member.status === 'Approved' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
                                                        }`}>{member.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="bg-slate-900 p-6 md:p-8 text-white flex flex-col md:flex-row justify-between items-center gap-6 print:bg-slate-900 print:text-black">
                                <div className="flex items-center gap-4">
                                    <div className="bg-white p-2 rounded-lg">
                                        <QrCode size={64} className="text-slate-900" />
                                    </div>
                                    <div className="text-xs text-slate-400 max-w-[200px]">
                                        <p>Tunjukkan QR Code ini kepada petugas saat keberangkatan.</p>
                                    </div>
                                </div>
                                <div className="text-center md:text-right">
                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Dicetak pada</p>
                                    <p className="text-xs font-mono text-slate-300">{new Date().toLocaleString('id-ID')}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
