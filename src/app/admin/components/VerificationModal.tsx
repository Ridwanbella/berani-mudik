import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, MapPin, Check, Calendar, CreditCard, Loader2, Bus as BusIcon, Ticket, QrCode, ArrowRight, CheckCircle2, Users } from 'lucide-react';

type VerificationModalProps = {
    registrant: any;
    onClose: () => void;
    onVerify: (status: 'Approved' | 'Rejected', reason?: string) => Promise<any>;
    isUpdating: boolean;
};

export default function VerificationModal({ registrant, onClose, onVerify, isUpdating }: VerificationModalProps) {
    const [successData, setSuccessData] = useState<any>(null);
    const [localIsUpdating, setLocalIsUpdating] = useState(false);

    if (!registrant) return null;

    const handleAction = async (status: 'Approved' | 'Rejected') => {
        setLocalIsUpdating(true);
        const res = await onVerify(status);
        if (res && res.success && status === 'Approved') {
            setSuccessData(res.data);
        }
        setLocalIsUpdating(false);
    };

    const formatDate = (date: any) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const isApproved = registrant.status === 'Approved' || !!successData;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={successData ? undefined : onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-[40px] shadow-2xl w-full max-w-5xl h-[90vh] md:h-auto md:max-h-[85vh] overflow-hidden relative z-10 flex flex-col md:flex-row border border-white/20"
            >
                {/* Left: KTP Viewer / Success Illustration */}
                <div className={`w-full md:w-1/2 flex flex-col relative h-[300px] md:h-auto transition-colors duration-500 ${successData ? 'bg-blue-600' : 'bg-slate-950'}`}>
                    {successData ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-white text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', damping: 12 }}
                                className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-8 border border-white/30"
                            >
                                <CheckCircle2 size={48} className="text-white" />
                            </motion.div>
                            <h3 className="text-3xl font-black mb-4 leading-tight">Verifikasi Berhasil!</h3>
                            <p className="text-blue-100 font-medium leading-relaxed mb-10">
                                Pendaftaran telah disetujui. Tiket elektronik telah dibuat secara otomatis dan kursi telah dialokasikan.
                            </p>
                            <div className="w-full bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-200">Kode Booking</p>
                                    <p className="font-mono font-bold">{successData.bookingCode}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white rounded-xl">
                                        <QrCode size={48} className="text-blue-600" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-[9px] font-black uppercase text-blue-200">Status Tiket</p>
                                        <p className="text-sm font-black italic">AKTIF / VALID</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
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
                        </>
                    )}
                </div>

                {/* Right: Validation Info / Ticket Details */}
                <div className="w-full md:w-1/2 p-10 md:p-12 overflow-y-auto flex flex-col bg-white">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                                {successData ? 'E-Tiket Terbit' : 'Panel Verifikasi'}
                            </h3>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
                                {successData ? 'Bukti Persetujuan Mudik' : 'Sistem Validasi Mudik SULTENG'}
                            </p>
                        </div>
                        <button onClick={onClose} className="p-2.5 hover:bg-slate-100 rounded-2xl text-slate-400 transition-all active:scale-95">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-8 flex-1">
                        {/* Bus Assignment Info */}
                        {isApproved && (
                            <div className="space-y-4 animate-in slide-in-from-top-4 duration-500">
                                <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
                                    <BusIcon size={12} /> Kendaraan & Alokasi Kursi
                                </label>
                                <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Armada / PO</p>
                                            <p className="text-sm font-black text-blue-900">
                                                {successData?.armada || registrant.armada?.name || registrant.bus?.name || 'Assigned'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Nomor Polisi</p>
                                            <p className="text-sm font-black text-blue-900 font-mono italic">
                                                {successData?.nopol || registrant.bus?.nopol || '-'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-blue-100 grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Terminal Keberangkatan</p>
                                            <p className="text-xs font-bold text-slate-700">
                                                {successData?.terminal || registrant.armada?.terminal || 'Terminal Pusat'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Total Kursi</p>
                                            <p className="text-xl font-black text-blue-600 tracking-tighter">
                                                {registrant.passengerCount || 1}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Travel Block (Route) */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <MapPin size={12} className="text-blue-500" /> Rute Perjalanan
                            </label>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-5">
                                    <MapPin size={80} />
                                </div>
                                <div className="flex gap-6 relative z-10">
                                    <div className="flex flex-col items-center">
                                        <div className="w-4 h-4 rounded-full border-4 border-blue-500 bg-white shadow-sm" />
                                        <div className="w-0.5 flex-1 border-l-2 border-dashed border-slate-300 my-1" />
                                        <div className="w-4 h-4 rounded-full border-4 border-red-500 bg-white shadow-sm" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between py-0.5 min-h-[100px]">
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Titik Keberangkatan</p>
                                            <p className="text-sm font-bold text-slate-900">Kota Palu</p>
                                        </div>

                                        {successData?.routeStops && successData.routeStops.length > 2 && (
                                            <div className="py-2">
                                                <p className="text-[8px] font-bold text-slate-400 uppercase mb-1">Melalui:</p>
                                                <div className="flex flex-wrap gap-x-3 gap-y-1">
                                                    {successData.routeStops.slice(1, -1).map((stop: string, idx: number) => (
                                                        <span key={idx} className="text-[10px] font-bold text-slate-600 flex items-center gap-1">
                                                            <div className="w-1 h-1 rounded-full bg-slate-400" />
                                                            {stop}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Destinasi Akhir</p>
                                            <p className="text-base font-black text-blue-600 tracking-tight leading-none uppercase">
                                                {successData?.tujuan || registrant.tujuan}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Identity Block */}
                        {!successData && (
                            <div className="space-y-6">
                                {/* Main Registrant */}
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <CreditCard size={12} className="text-blue-500" /> Profil Identitas Utama
                                    </label>
                                    <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-4">
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Nama Lengkap</p>
                                            <p className="text-base font-black text-slate-900 uppercase">{registrant.nama}</p>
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
                                        </div>
                                    </div>
                                </div>

                                {/* Family Members Section */}
                                {registrant.passengerCount > 1 && (
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Users size={12} className="text-indigo-500" /> Anggota Keluarga ({registrant.passengerCount - 1})
                                        </label>
                                        <div className="space-y-2">
                                            {(() => {
                                                // Ideally we fetch details, but as a fallback/interim we show we have count.
                                                // I will add a small fetching logic here or just a list if possible.
                                                return (
                                                    <div className="grid grid-cols-1 gap-2">
                                                        {/* We show a message that verification applies to all */}
                                                        <div className="p-4 bg-indigo-50/30 border border-indigo-100 rounded-2xl">
                                                            <p className="text-[10px] text-indigo-700 font-bold leading-relaxed">
                                                                Terdapat {registrant.passengerCount - 1} anggota keluarga lainnya dalam grup ini.
                                                                Tindakan Setuju/Tolak akan berlaku untuk <strong>seluruh grup</strong> secara otomatis.
                                                            </p>
                                                        </div>
                                                    </div>
                                                )
                                            })()}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Action Block */}
                    {!isApproved && !successData && (
                        <div className="mt-12 flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-100">
                            <button
                                onClick={() => handleAction('Rejected')}
                                disabled={isUpdating || localIsUpdating}
                                className="flex-1 py-4.5 rounded-2xl border-2 border-slate-50 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all active:scale-95 disabled:opacity-50"
                            >
                                Tolak
                            </button>
                            <button
                                onClick={() => handleAction('Approved')}
                                disabled={isUpdating || localIsUpdating}
                                className="flex-[2] py-4.5 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl shadow-slate-900/10 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
                            >
                                {(isUpdating || localIsUpdating) ? <Loader2 size={16} className="animate-spin" /> : <><Check size={18} /> Setujui Berangkat</>}
                            </button>
                        </div>
                    )}

                    {successData && (
                        <div className="mt-12 pt-8 border-t border-slate-100">
                            <button
                                onClick={onClose}
                                className="w-full py-4.5 rounded-2xl bg-blue-600 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95 flex items-center justify-center gap-3"
                            >
                                <CheckCircle2 size={18} /> Selesai & Tutup
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
