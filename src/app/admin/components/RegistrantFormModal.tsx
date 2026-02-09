'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Save, AlertCircle, Calendar, MapPin, User, Phone, Home } from 'lucide-react';
import { createRegistrantAdmin, updateRegistrantAdmin } from '@/actions/dashboard';

const DESTINATIONS = [
    'Kabupaten Donggala',
    'Kabupaten Sigi',
    'Kabupaten Parigi Moutong',
    'Kabupaten Poso',
    'Kabupaten Tojo Una-Una',
    'Kabupaten Toli-Toli',
    'Kabupaten Buol',
    'Kabupaten Banggai',
    'Kabupaten Banggai Laut',
    'Kabupaten Banggai Kepulauan',
    'Kabupaten Morowali',
    'Kabupaten Morowali Utara'
];

type RegistrantFormModalProps = {
    registrant?: any;
    onClose: () => void;
    onSuccess: () => void;
};

export default function RegistrantFormModal({ registrant, onClose, onSuccess }: RegistrantFormModalProps) {
    const isEdit = !!registrant;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Format date for input[type="date"]
    const formatDate = (date: any) => {
        if (!date) return '';
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);

        try {
            let res;
            if (isEdit) {
                res = await updateRegistrantAdmin(registrant.id, formData);
            } else {
                res = await createRegistrantAdmin(formData);
            }

            if (res.success) {
                onSuccess();
            } else {
                setError(res.message || 'Terjadi kesalahan.');
            }
        } catch (err) {
            setError('Gagal memproses data.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden my-auto"
            >
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                        <h3 className="font-black text-xl text-slate-900 tracking-tight">
                            {isEdit ? 'Edit Profil Pemudik' : 'Pendaftaran Manual Admin'}
                        </h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Berani Mudik SULTENG 2026</p>
                    </div>
                    <button onClick={onClose} className="p-2.5 hover:bg-slate-200 rounded-2xl transition-all text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-xs font-bold flex items-center gap-3">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Nama */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Lengkap</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                <input name="nama" required defaultValue={registrant?.nama} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all" placeholder="Sesuai KTP" />
                            </div>
                        </div>

                        {/* NIK */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NIK (16 Digit)</label>
                            <input name="nik" required defaultValue={registrant?.nik} maxLength={16} pattern="\d{16}" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all" placeholder="16 Digit Angka" />
                        </div>

                        {/* Tempat Lahir */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tempat Lahir</label>
                            <input name="tempat_lahir" required defaultValue={registrant?.tempat_lahir} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all" placeholder="Kota / Kabupaten" />
                        </div>

                        {/* Tanggal Lahir */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tanggal Lahir</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                <input type="date" name="tanggal_lahir" required defaultValue={formatDate(registrant?.tanggal_lahir)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all" />
                            </div>
                        </div>

                        {/* WhatsApp */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nomor WhatsApp</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                <input type="tel" name="phone" required defaultValue={registrant?.phone} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all" placeholder="08..." />
                            </div>
                        </div>

                        {/* Tujuan */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tujuan Mudik</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={16} />
                                <select name="tujuan" required defaultValue={registrant?.tujuan} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-00 focus:bg-white focus:border-blue-400 outline-none transition-all appearance-none cursor-pointer">
                                    <option value="" disabled>Pilih Tujuan</option>
                                    {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Alamat Domisili Saat Ini</label>
                        <div className="relative">
                            <Home className="absolute left-4 top-4 text-slate-300" size={16} />
                            <textarea name="alamat_saat_ini" required defaultValue={registrant?.alamat_saat_ini} rows={3} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all resize-none" placeholder="Alamat lengkap domisili sekarang..." />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-2">
                        {/* Hubungan */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hubungan Keluarga</label>
                            <select name="hubungan" defaultValue={registrant?.hubungan || 'Kepala Keluarga'} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all cursor-pointer">
                                <option value="Kepala Keluarga">Pendaftar Utama</option>
                                <option value="Istri">Istri</option>
                                <option value="Suami">Suami</option>
                                <option value="Anak">Anak</option>
                                <option value="Orang Tua">Orang Tua</option>
                                <option value="Kerabat">Kerabat</option>
                                <option value="Lainnya">Lainnya</option>
                            </select>
                        </div>

                        {/* Status */}
                        {isEdit && (
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Status Verifikasi</label>
                                <select name="status" defaultValue={registrant?.status} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-400 outline-none transition-all cursor-pointer">
                                    <option value="Pending">Pending</option>
                                    <option value="Approved">Approved</option>
                                    <option value="Rejected">Rejected</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                        )}
                    </div>

                    <div className="pt-6 flex gap-4">
                        <button type="button" onClick={onClose} className="flex-1 py-4 px-4 rounded-2xl font-black text-slate-400 text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">Batal</button>
                        <button type="submit" disabled={isLoading} className="flex-[2] py-4 px-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 disabled:opacity-50">
                            {isLoading ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18} /> Simpan Data</>}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
