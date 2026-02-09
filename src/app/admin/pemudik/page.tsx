'use client';

import React, { useState, useEffect } from 'react';
import { getRegistrants } from '@/actions/dashboard';
import RegistrantDetailModal from '../components/RegistrantDetailModal';
import RegistrantsManager from '../components/RegistrantsManager';

export default function PemudikPage() {
    const [registrantsData, setRegistrantsData] = useState<any[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRegistrants, setTotalRegistrants] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);

    const [filters, setFilters] = useState({
        search: '',
        status: 'All',
        tujuan: 'All'
    });

    const [isExporting, setIsExporting] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        const fetchRegistrants = async () => {
            setIsLoading(true);
            try {
                const res = await getRegistrants(currentPage, 10, filters.search, filters.status, filters.tujuan);
                setRegistrantsData(res.registrants);
                setTotalPages(res.totalPages);
                setTotalRegistrants(res.total);
            } catch (error) {
                console.error("Failed to fetch registrants", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchRegistrants();
    }, [currentPage, filters, refreshKey]);

    const handleFilterChange = (key: 'search' | 'status' | 'tujuan', value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const handleExport = async () => {
        setIsExporting(true);
        // Reuse logic from RegistrantsManager.tsx if needed or implement here
        // For now, just a placeholder as the main logic is in the server action
        const { getRegistrants } = await import('@/actions/dashboard');
        const { registrants } = await getRegistrants(1, -1, filters.search, filters.status, filters.tujuan, true);

        const headers = ['Kode Booking', 'Nama', 'NIK', 'No HP', 'Tujuan', 'Jumlah Penumpang', 'Status', 'Tanggal Daftar'];
        const rows = registrants.map((r: any) => [
            `"${r.bookingCode || ''}"`,
            `"${r.nama || ''}"`,
            `'${r.nik || ''}'`,
            `"${r.phone || ''}"`,
            `"${r.tujuan || ''}"`,
            `"${r.passengerCount || 1}"`,
            `"${r.status || ''}"`,
            `"${r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ''}"`
        ]);

        const csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map((e: any[]) => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Data_Pemudik_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsExporting(false);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Data Pemudik</h2>
                <p className="text-slate-500 font-medium">Manajemen data peserta mudik gratis.</p>
            </div>

            <RegistrantsManager
                registrants={registrantsData}
                loading={isLoading}
                currentPage={currentPage}
                totalPages={totalPages}
                totalRegistrants={totalRegistrants}
                onPageChange={setCurrentPage}
                filters={filters}
                onFilterChange={handleFilterChange}
                onExport={handleExport}
                isExporting={isExporting}
                onVerifyClick={(reg) => {
                    setSelectedDetailId(reg.id);
                    setShowDetailModal(true);
                }}
                onRefresh={() => setRefreshKey(prev => prev + 1)}
            />
            {showDetailModal && selectedDetailId && (
                <RegistrantDetailModal
                    registrantId={selectedDetailId}
                    onClose={() => {
                        setShowDetailModal(false);
                        setSelectedDetailId(null);
                    }}
                />
            )}
        </div>
    );
}
