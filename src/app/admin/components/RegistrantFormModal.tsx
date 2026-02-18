'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, AlertCircle, Calendar, MapPin, User, Phone, Home, Plus, Trash2, Users, Loader2, Activity, Info, CreditCard } from 'lucide-react';
import { createRegistrantAdmin, updateRegistrantAdmin, getRegistrantDetail } from '@/actions/dashboard';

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
    const [isFetching, setIsFetching] = useState(isEdit);
    const [error, setError] = useState<string | null>(null);
    const [passengers, setPassengers] = useState<any[]>([]);

    // State for main registrant fields (to handle uncontrolled/controlled mix for pre-fill)
    const [mainData, setMainData] = useState<any>(registrant || {});

    useEffect(() => {
        if (isEdit && registrant.id) {
            const fetchFullDetail = async () => {
                const res = await getRegistrantDetail(registrant.id);
                if (res) {
                    setMainData(res.main);
                    setPassengers(res.family || []);
                }
                setIsFetching(false);
            };
            fetchFullDetail();
        }
    }, [isEdit, registrant?.id]);

    const formatDate = (date: any) => {
        if (!date) return '';
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    };

    const addPassenger = () => {
        setPassengers([...passengers, { nama: '', nik: '', jenisKelamin: '', hubungan: 'Anak' }]);
    };

    const removePassenger = (index: number) => {
        const newPassengers = [...passengers];
        newPassengers.splice(index, 1);
        setPassengers(newPassengers);
    };

    const updatePassenger = (index: number, field: string, value: string) => {
        const newPassengers = [...passengers];
        newPassengers[index] = { ...newPassengers[index], [field]: value };
        setPassengers(newPassengers);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);

        // Ensure NIK is included even if it's disabled/readonly by using state or hidden input
        if (isEdit) {
            formData.set('nik', mainData.nik);
        }

        // Add passengers JSON
        formData.append('passengers', JSON.stringify(passengers));

        try {
            let res;
            if (isEdit) {
                res = await updateRegistrantAdmin(mainData.id, formData);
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-hidden" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-[40px] w-full max-w-4xl shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="px-10 py-7 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-slate-50 to-white">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl ${isEdit ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'}`}>
                                <User size={20} strokeWidth={2.5} />
                            </div>
                            <h3 className="font-black text-2xl text-slate-900 tracking-tight">
                                {isEdit ? 'Koreksi Data Pemudik' : 'Pendaftaran Baru (Admin)'}
                            </h3>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-1.5 ml-12">Berani Mudik SULTENG 2026</p>
                    </div>
                    <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-2xl transition-all text-slate-400 hover:text-slate-600 active:scale-90">
                        <X size={24} />
                    </button>
                </div>

                {isFetching ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-24 space-y-4">
                        <div className="relative">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="w-12 h-12 border-4 border-slate-100 border-t-blue-600 rounded-full"
                            />
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Sinkronisasi Data...</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} id="edit-registrant-form" className="flex-1 overflow-y-auto no-scrollbar p-10 space-y-10">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-[11px] font-black uppercase tracking-wider flex items-center gap-3"
                            >
                                <AlertCircle size={18} />
                                {error}
                            </motion.div>
                        )}

                        {/* Main Info Section */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 pb-3 border-b-2 border-slate-100">
                                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm">
                                    <Info size={18} strokeWidth={2.5} />
                                </div>
                                <h4 className="text-base font-black text-slate-900 uppercase tracking-wide">Data Pendaftar Utama</h4>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                {/* Nama */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nama Lengkap (Sesuai KTP)</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                                        <input
                                            name="nama"
                                            required
                                            defaultValue={mainData.nama}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-300"
                                            placeholder="Ex: Ahmad Jabarani"
                                        />
                                    </div>
                                </div>

                                {/* NIK */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">NIK (Nomor Induk Kependudukan)</label>
                                    <div className="relative">
                                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                        <input
                                            name="nik"
                                            readOnly={isEdit}
                                            required
                                            defaultValue={mainData.nik}
                                            maxLength={16}
                                            className={`w-full pl-12 pr-4 py-3.5 ${isEdit ? 'bg-slate-100 text-slate-500 cursor-not-allowed border-slate-200' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'} border rounded-2xl font-mono font-bold text-sm outline-none transition-all tracking-widest`}
                                            placeholder="16 Digit Angka"
                                        />
                                        {isEdit && <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-200 text-slate-500 px-2 py-0.5 rounded text-[8px] font-black uppercase">Read Only</div>}
                                    </div>
                                </div>

                                {/* Tempat Lahir */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tempat Lahir</label>
                                    <div className="relative group">
                                        <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                                        <input
                                            name="tempat_lahir"
                                            required
                                            defaultValue={mainData.tempat_lahir}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                            placeholder="Ex: Kota Palu"
                                        />
                                    </div>
                                </div>

                                {/* Tanggal Lahir */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tanggal Lahir</label>
                                    <div className="relative group">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                                        <input
                                            type="date"
                                            name="tanggal_lahir"
                                            required
                                            defaultValue={formatDate(mainData.tanggal_lahir)}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nomor WhatsApp Aktif</label>
                                    <div className="relative group">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-500 transition-colors" size={18} />
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            defaultValue={mainData.phone}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all"
                                            placeholder="08xxxxxxxxxx"
                                        />
                                    </div>
                                </div>

                                {/* Jenis Kelamin */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Jenis Kelamin</label>
                                    <div className="relative group">
                                        <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                                        <select
                                            name="jenisKelamin"
                                            required
                                            defaultValue={mainData.jenisKelamin}
                                            className="w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all cursor-pointer appearance-none"
                                        >
                                            <option value="" disabled>Pilih Jenis Kelamin</option>
                                            <option value="Laki-laki">Laki-laki</option>
                                            <option value="Perempuan">Perempuan</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Asal */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Asal Mudik</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                                        <select
                                            name="asal"
                                            required
                                            defaultValue={mainData.asal}
                                            className="w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="" disabled>Pilih Asal Mudik</option>
                                            {/* Common Origins */}
                                            <option value="Kota Palu">Kota Palu</option>
                                            <option value="Kabupaten Donggala">Kabupaten Donggala</option>
                                            <option value="Surabaya">Surabaya</option>
                                            <option value="Balikpapan">Balikpapan</option>
                                            <option value="Makassar">Makassar</option>
                                            <option value="Bitung">Bitung</option>
                                            <option value="Bau-Bau">Bau-Bau</option>
                                            <option disabled>--- Tujuan Lainnya ---</option>
                                            {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                </div>

                                {/* Tujuan */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tujuan Mudik</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-red-500 transition-colors" size={18} />
                                        <select
                                            name="tujuan"
                                            required
                                            defaultValue={mainData.tujuan}
                                            className="w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="" disabled>Pilih Tujuan Mudik</option>
                                            {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                </div>

                                {/* Status - Only if Edit */}
                                {isEdit && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Status Pendaftaran</label>
                                        <select
                                            name="status"
                                            defaultValue={mainData.status}
                                            className={`w-full px-4 py-3.5 border rounded-2xl font-bold text-sm focus:outline-none transition-all cursor-pointer appearance-none ${mainData.status === 'Approved' ? 'bg-green-50 border-green-200 text-green-700' :
                                                mainData.status === 'Rejected' ? 'bg-red-50 border-red-200 text-red-700' :
                                                    'bg-amber-50 border-amber-200 text-amber-700'
                                                }`}
                                        >
                                            <option value="Pending">🟡 Pending / Menunggu</option>
                                            <option value="Approved">🟢 Approved / Disetujui</option>
                                            <option value="Rejected">🔴 Rejected / Ditolak</option>
                                            <option value="Cancelled">⚪ Cancelled / Dibatalkan</option>
                                        </select>
                                    </div>
                                )}
                            </div>

                            {/* Address */}
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Alamat Domisili Saat Ini</label>
                                <div className="relative group">
                                    <Home className="absolute left-4 top-4 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                                    <textarea
                                        name="alamat_saat_ini"
                                        required
                                        defaultValue={mainData.alamat_saat_ini}
                                        rows={3}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all resize-none"
                                        placeholder="Tuliskan alamat lengkap tempat tinggal sekarang..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Family Section */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-sm">
                                        <Users size={18} strokeWidth={2.5} />
                                    </div>
                                    <h4 className="text-base font-black text-slate-900 uppercase tracking-wide">Data Anggota Keluarga</h4>
                                </div>
                                <button
                                    type="button"
                                    onClick={addPassenger}
                                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
                                >
                                    <Plus size={14} strokeWidth={3} />
                                    Tambah Anggota
                                </button>
                            </div>

                            {passengers.length === 0 ? (
                                <div className="py-12 flex flex-col items-center justify-center bg-slate-50 rounded-[32px] border border-dashed border-slate-200">
                                    <Users size={40} className="text-slate-200 mb-3" />
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Belum ada anggota keluarga</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-4">
                                    <AnimatePresence>
                                        {passengers.map((p, index) => (
                                            <motion.div
                                                key={p.id || `new-${index}`}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                className="p-6 bg-white border border-slate-200 rounded-[32px] relative group hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
                                            >
                                                <div className="flex items-center justify-between mb-5">
                                                    <div className="flex items-center gap-2">
                                                        <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] font-black">{index + 1}</span>
                                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Informasi Anggota</span>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => removePassenger(index)}
                                                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-tight ml-1">Nama Lengkap</label>
                                                        <input
                                                            value={p.nama}
                                                            onChange={(e) => updatePassenger(index, 'nama', e.target.value)}
                                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs font-bold text-slate-900 focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm"
                                                            placeholder="Nama Anggota"
                                                            required
                                                        />
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-tight ml-1">NIK (Readonly if Exist)</label>
                                                        <input
                                                            value={p.nik}
                                                            readOnly={!!p.id}
                                                            onChange={(e) => updatePassenger(index, 'nik', e.target.value)}
                                                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs font-mono font-bold ${p.id ? 'text-slate-400' : 'text-slate-900'} focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm`}
                                                            placeholder="16 Digit NIK"
                                                            required
                                                            maxLength={16}
                                                        />
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-tight ml-1">Jenis Kelamin</label>
                                                        <select
                                                            value={p.jenisKelamin}
                                                            onChange={(e) => updatePassenger(index, 'jenisKelamin', e.target.value)}
                                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs font-bold text-slate-900 focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm cursor-pointer"
                                                            required
                                                        >
                                                            <option value="" disabled>Pilih</option>
                                                            <option value="Laki-laki">Laki-laki</option>
                                                            <option value="Perempuan">Perempuan</option>
                                                        </select>
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-tight ml-1">Hubungan</label>
                                                        <select
                                                            value={p.hubungan}
                                                            onChange={(e) => updatePassenger(index, 'hubungan', e.target.value)}
                                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs font-bold text-slate-900 focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm cursor-pointer"
                                                        >
                                                            <option value="Istri">Istri</option>
                                                            <option value="Suami">Suami</option>
                                                            <option value="Anak">Anak</option>
                                                            <option value="Orang Tua">Orang Tua</option>
                                                            <option value="Kerabat">Kerabat</option>
                                                            <option value="Lainnya">Lainnya</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>
                    </form>
                )}

                {/* Footer Actions */}
                <div className="px-10 py-8 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-center">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-slate-400 text-[10px] uppercase tracking-[0.2em] hover:bg-slate-200 transition-all order-2 sm:order-1 active:scale-95"
                    >
                        Batalkan Perubahan
                    </button>
                    <button
                        type="submit"
                        form="edit-registrant-form"
                        disabled={isLoading || isFetching}
                        className="w-full sm:flex-1 py-4.5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-3 disabled:opacity-50 order-1 sm:order-2 active:scale-95"
                    >
                        {isLoading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                <Save size={20} />
                                {isEdit ? 'Simpan & Perbarui Data' : 'Daftarkan Sekarang'}
                            </>
                        )}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
