'use client';

import React, { useState, useEffect } from 'react';
import { getRegistrants, updateRegistrantStatus } from '@/actions/dashboard';
import RegistrantsManager from '../components/RegistrantsManager';
import VerificationModal from '../components/VerificationModal';

export default function VerifikasiPage() {
    const [registrantsData, setRegistrantsData] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedRegistrant, setSelectedRegistrant] = useState<any>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        const fetchPending = async () => {
            setIsLoading(true);
            // Forced to Pending status for verification page
            const res = await getRegistrants(1, 50, '', 'Pending', 'All');
            setRegistrantsData(res.registrants);
            setIsLoading(false);
        };
        fetchPending();
    }, [refreshKey]);

    const handleVerify = async (id: string, status: 'Approved' | 'Rejected') => {
        setIsUpdating(true);
        const res = await updateRegistrantStatus(id, status);
        if (res.success) {
            setSelectedRegistrant(null);
            setRefreshKey(prev => prev + 1);
        } else {
            alert(res.error || 'Gagal verifikasi');
        }
        setIsUpdating(false);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Verifikasi Pemudik</h2>
                <p className="text-slate-500 font-medium">Validasi dokumen dan data pendaftar yang belum diverifikasi.</p>
            </div>

            <RegistrantsManager
                registrants={registrantsData}
                loading={isLoading}
                currentPage={1}
                totalPages={1}
                totalRegistrants={registrantsData.length}
                onPageChange={() => { }}
                filters={{ search: '', status: 'Pending', tujuan: 'All' }}
                onFilterChange={() => { }}
                onExport={() => { }}
                isExporting={false}
                onVerifyClick={setSelectedRegistrant}
                onRefresh={() => setRefreshKey(prev => prev + 1)}
            />

            {selectedRegistrant && (
                <VerificationModal
                    registrant={selectedRegistrant}
                    onClose={() => setSelectedRegistrant(null)}
                    onVerify={(status) => handleVerify(selectedRegistrant.id, status as 'Approved' | 'Rejected')}
                    isUpdating={isUpdating}
                />
            )}
        </div>
    );
}
