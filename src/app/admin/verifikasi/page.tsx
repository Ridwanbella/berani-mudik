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
            const res = await getRegistrants(1, 100, searchTerm, 'Pending', 'All', false, true);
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
                // Don't close KTP modal yet if it's an approval, let the modal show the success state
                if (status === 'Rejected') {
                    setSelectedForKtp(null);
                }
                setConfirmApproval(null);
                setRefreshKey(prev => prev + 1);
            } else {
                alert(res.error || 'Gagal verifikasi');
            }
            return res;
        } catch (err) {
            alert('Terjadi kesalahan sistem.');
            return { success: false, error: 'System Error' };
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Compact Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white shadow-xl">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/15 to-transparent pointer-events-none" />
                <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    {/* Left: Title */}
                    <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest mb-3">
                            <ShieldCheck size={11} /> Panel Verifikasi
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                            Verifikasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Pendaftaran</span>
                        </h2>
                        <p className="text-slate-400 mt-1.5 text-xs font-medium leading-relaxed max-w-sm">
                            Verifikasi pendaftar utama — anggota keluarga otomatis ikut disetujui/ditolak.
                        </p>
                    </div>

                    {/* Right: Stats + Refresh */}
                    <div className="flex items-center gap-3 shrink-0">
                        <div className="bg-white/5 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl text-center">
                            <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Menunggu</p>
                            <p className="text-2xl font-black text-white leading-none mt-1">{totalCount}</p>
                            <div className="flex items-center gap-1 mt-1 text-slate-500 text-[9px] font-bold justify-center">
                                <Clock size={9} /> Antrian
                            </div>
                        </div>
                        <button
                            onClick={() => setRefreshKey(prev => prev + 1)}
                            className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center gap-1.5 cursor-pointer hover:bg-white/10 transition-all active:scale-95"
                            title="Refresh"
                        >
                            <RotateCcw size={20} className={`text-slate-400 ${isLoading ? 'animate-spin text-blue-400' : ''}`} />
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Refresh</p>
                        </button>
                    </div>
                </div>
            </div>

            {/* Toolbar & Search */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <div className="relative group flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                    <input
                        type="text"
                        placeholder="Cari Nama, NIK, atau Kode Booking..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                    />
                </div>
                <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-100 px-4 py-3 rounded-xl shrink-0">
                    <AlertCircle size={15} className="text-amber-500 shrink-0" />
                    <p className="text-[11px] font-bold text-amber-700 leading-tight">Pastikan KTP terbaca jelas sebelum menyetujui.</p>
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
                        key="rejection-modal"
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
                        key="verification-modal"
                        registrant={selectedForKtp}
                        onClose={() => setSelectedForKtp(null)}
                        onVerify={async (status) => {
                            if (status === 'Approved') return await handleVerify(selectedForKtp.id, 'Approved');
                            else {
                                setSelectedForRejection(selectedForKtp);
                                return { success: false, message: 'Rejected' };
                            }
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
