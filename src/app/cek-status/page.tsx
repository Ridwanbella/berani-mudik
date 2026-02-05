'use client';

import React, { useState } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { checkStatus, cancelRegistration } from '@/actions/check-status';
import Link from 'next/link';
import { ArrowLeft, Search, User, Users, MapPin, Calendar, Clock, CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
            {pending ? (
                <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Memeriksa...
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

    return (
        <div className="min-h-screen bg-slate-50 font-sans py-12 px-4">
            <div className="max-w-xl mx-auto">
                <Link href="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors font-medium">
                    <ArrowLeft size={20} className="mr-2" />
                    Kembali ke Beranda
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
                >
                    <div className="bg-blue-600 px-8 py-6 text-white">
                        <h1 className="text-2xl font-bold">Cek Status Pendaftaran</h1>
                        <p className="text-blue-100 opacity-90 mt-1 text-sm">Masukan data diri Anda untuk melihat status tiket mudik.</p>
                    </div>

                    <div className="p-8">
                        <form action={formAction} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">NIK (Nomor Induk Kependudukan)</label>
                                <input
                                    type="text"
                                    name="nik"
                                    placeholder="16 digit angka NIK"
                                    maxLength={16}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 placeholder-slate-400 bg-white"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Nomor WhatsApp</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Nomor HP yang didaftarkan"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 placeholder-slate-400 bg-white"
                                />
                            </div>

                            <SubmitButton />
                        </form>

                        <AnimatePresence mode="wait">
                            {state.message && !state.success && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-6 bg-red-50 text-red-600 p-4 rounded-xl flex items-start gap-3 border border-red-100"
                                >
                                    <AlertCircle className="shrink-0 mt-0.5" size={20} />
                                    <p className="text-sm font-medium">{state.message}</p>
                                </motion.div>
                            )}

                            {state.success && state.data && (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mt-8 border-t border-slate-100 pt-8"
                                >
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${state.data.status === 'Approved' ? 'bg-green-100 text-green-600' :
                                            state.data.status === 'Rejected' ? 'bg-red-100 text-red-600' :
                                                'bg-amber-100 text-amber-600'
                                            }`}>
                                            {state.data.status === 'Approved' && <CheckCircle2 size={32} />}
                                            {state.data.status === 'Rejected' && <XCircle size={32} />}
                                            {state.data.status === 'Pending' && <Clock size={32} />}
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Status Pendaftaran</p>
                                            <h2 className={`text-2xl font-bold ${state.data.status === 'Approved' ? 'text-green-600' :
                                                state.data.status === 'Rejected' ? 'text-red-600' :
                                                    'text-amber-600'
                                                }`}>
                                                {state.data.status === 'Approved' ? 'Disetujui' :
                                                    state.data.status === 'Rejected' ? 'Ditolak' :
                                                        'Menunggu Verifikasi'}
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
                                        <div className="flex justify-between border-b border-slate-200 pb-2">
                                            <span className="text-slate-500 text-sm flex items-center gap-2">
                                                <User size={14} /> Nama
                                            </span>
                                            <span className="font-bold text-slate-800 text-right">{state.data.nama}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-slate-200 pb-2">
                                            <span className="text-slate-500 text-sm flex items-center gap-2">
                                                <MapPin size={14} /> Tujuan
                                            </span>
                                            <span className="font-bold text-blue-600 text-right">{state.data.tujuan}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-slate-200 pb-2">
                                            <span className="text-slate-500 text-sm flex items-center gap-2">
                                                <Users size={14} /> Kategori
                                            </span>
                                            <span className="font-bold text-slate-800 text-right">{state.data.kategori}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-500 text-sm flex items-center gap-2">
                                                <Calendar size={14} /> Tanggal Daftar
                                            </span>
                                            <span className="font-bold text-slate-800 text-right">
                                                {new Date(state.data.createdAt).toLocaleDateString('id-ID', {
                                                    day: 'numeric', month: 'long', year: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </div>

                                    {state.data.status === 'Pending' && (
                                        <div className="mt-6 bg-amber-50 text-amber-800 p-4 rounded-xl text-sm leading-relaxed border border-amber-100 flex gap-3">
                                            <Info size={20} className="shrink-0 text-amber-600" />
                                            <p>Data Anda sedang diverifikasi oleh admin. Mohon cek secara berkala.</p>
                                        </div>
                                    )}

                                    {state.data.status === 'Approved' && (
                                        <div className="mt-6 bg-green-50 text-green-800 p-4 rounded-xl text-sm leading-relaxed border border-green-100 flex gap-3">
                                            <CheckCircle2 size={20} className="shrink-0 text-green-600" />
                                            <p>Selamat! Pendaftaran Anda disetujui. Silakan datang ke kantor Dishub untuk pengambilan tiket dengan membawa KTP asli.</p>
                                        </div>
                                    )}

                                    {/* Group Members Section */}
                                    {state.data.groupMembers && state.data.groupMembers.length > 0 && (
                                        <div className="mt-8 border-t border-slate-100 pt-8">
                                            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                <Users size={18} className="text-blue-600" />
                                                Daftar Penumpang (Satu Kode Booking)
                                            </h3>
                                            <div className="space-y-3">
                                                <div className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-bold inline-block mb-2">
                                                    Kode Booking: {state.data.bookingCode}
                                                </div>

                                                {state.data.groupMembers.map((member: any) => (
                                                    <div key={member.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center">
                                                        <div>
                                                            <p className="font-bold text-slate-800 text-sm">{member.nama}</p>
                                                            <p className="text-xs text-slate-500">NIK: {member.nik}</p>
                                                            <span className={`text-xs font-bold px-2 py-1 rounded-md mt-1 inline-block ${member.status === 'Approved' ? 'bg-green-100 text-green-600' :
                                                                    member.status === 'Rejected' ? 'bg-red-100 text-red-600' :
                                                                        member.status === 'Reserved' ? 'bg-purple-100 text-purple-600' :
                                                                            'bg-amber-100 text-amber-600'
                                                                }`}>
                                                                {member.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
