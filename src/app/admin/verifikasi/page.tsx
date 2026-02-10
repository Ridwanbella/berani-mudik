'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getRegistrants } from '@/actions/dashboard';
import { verifyRegistrant } from '@/actions/verification';
import { ShieldCheck, AlertCircle, Users, CheckCircle2, Clock, Search, RotateCcw } from 'lucide-react';
import VerificationTable from '../components/VerificationTable';
import RejectionModal from '../components/RejectionModal';
import VerificationModal from '../components/VerificationModal';
import ConfirmModal from '../components/ConfirmModal';

export default function VerifikasiPage() {
    const [registrantsData, setRegistrantsData] = useState<any[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedForKtp, setSelectedForKtp] = useState<any>(null);
    const [selectedForRejection, setSelectedForRejection] = useState<any>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [confirmApproval, setConfirmApproval] = useState<any>(null);

    // Fetch only Pending status for verification page
    useEffect(() => {
        const fetchPending = async () => {
            setIsLoading(true);
            const res = await getRegistrants(1, 100, searchTerm, 'Pending', 'All');
            setRegistrantsData(res.registrants);
            setTotalCount(res.total);
            setIsLoading(false);
        };
        fetchPending();
    }, [refreshKey, searchTerm]);

    const handleVerify = async (id: string, status: 'Approved' | 'Rejected', reason?: string) => {
        if (status === 'Approved' && !confirmApproval) {
            setConfirmApproval({ id, status, reason });
            return;
        }

        setIsUpdating(true);
        try {
            const res = await verifyRegistrant(id, status, reason);
            if (res.success) {
                setSelectedForRejection(null);
                setSelectedForKtp(null);
                setConfirmApproval(null);
                setRefreshKey(prev => prev + 1);
            } else {
                alert(res.error || 'Gagal verifikasi');
            }
        } catch (err) {
            alert('Terjadi kesalahan sistem.');
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Premium Header Section */}
            <div className="relative overflow-hidden bg-slate-900 rounded-[40px] p-10 md:p-16 text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
                    <div className="max-w-xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                            <ShieldCheck size={12} />
                            Admin Verification Center
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                            Verifikasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Pendaftaran</span>
                        </h2>
                        <p className="text-slate-400 mt-6 text-lg font-medium leading-relaxed">
                            Validasi dokumen KTP dan data pendaftar secara teliti. Berikan persetujuan untuk yang memenuhi syarat atau tolak dengan alasan yang jelas.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[32px]">
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Menunggu</p>
                            <p className="text-3xl font-black text-white">{totalCount}</p>
                            <div className="flex items-center gap-2 mt-2 text-slate-500 italic text-[10px] font-bold">
                                <Clock size={10} />
                                Antrian Tertunda
                            </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[32px] flex flex-col justify-center items-center cursor-pointer hover:bg-white/10 transition-all active:scale-95" onClick={() => setRefreshKey(prev => prev + 1)}>
                            <RotateCcw size={24} className={`text-slate-400 ${isLoading ? 'animate-spin text-blue-400' : ''}`} />
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 text-center leading-tight">Refresh Data</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toolbar & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between px-2">
                <div className="relative group w-full max-w-md">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Cari Nama, NIK, atau Kode Booking..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-14 pr-6 py-4.5 bg-white border border-slate-200 rounded-[28px] font-bold text-sm text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm"
                    />
                </div>

                <div className="flex items-center gap-3 bg-amber-50 border border-amber-100 px-6 py-3 rounded-[24px]">
                    <div className="p-2 bg-amber-100 text-amber-600 rounded-xl">
                        <AlertCircle size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Catatan Admin</p>
                        <p className="text-[11px] font-bold text-amber-700 leading-tight">Pastikan foto KTP terbaca jelas sebelum menyetujui pendaftaran.</p>
                    </div>
                </div>
            </div>

            {/* Verification Table */}
            <VerificationTable
                registrants={registrantsData}
                loading={isLoading}
                currentPage={1}
                totalRegistrants={totalCount}
                onApprove={(reg) => handleVerify(reg.id, 'Approved')}
                onReject={(reg) => setSelectedForRejection(reg)}
                onViewKtp={(reg) => setSelectedForKtp(reg)}
            />

            {/* Modals Container */}
            <AnimatePresence>
                {/* Rejection Reason Modal */}
                {selectedForRejection && (
                    <RejectionModal
                        isOpen={!!selectedForRejection}
                        onClose={() => setSelectedForRejection(null)}
                        registrantName={selectedForRejection.nama}
                        isUpdating={isUpdating}
                        onConfirm={(reason) => handleVerify(selectedForRejection.id, 'Rejected', reason)}
                    />
                )}

                {/* Full Verification / KTP Detail Modal */}
                {selectedForKtp && (
                    <VerificationModal
                        registrant={selectedForKtp}
                        onClose={() => setSelectedForKtp(null)}
                        onVerify={(status) => {
                            if (status === 'Approved') handleVerify(selectedForKtp.id, 'Approved');
                            else setSelectedForRejection(selectedForKtp);
                        }}
                        isUpdating={isUpdating}
                    />
                )}
            </AnimatePresence>

            <ConfirmModal
                isOpen={!!confirmApproval}
                onClose={() => setConfirmApproval(null)}
                onConfirm={async () => {
                    if (confirmApproval) {
                        await handleVerify(confirmApproval.id, 'Approved');
                    }
                }}
                title="Konfirmasi Persetujuan"
                description={`Apakah Anda yakin ingin menyetujui pendaftaran ini? Sistem akan otomatis mencetak tiket dan mengalokasikan kursi untuk pemudik ini.`}
                variant="success"
                confirmText="Setujui Sekarang"
            />
        </div>
    );
}
