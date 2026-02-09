import React from 'react';
import { getDashboardStats, getRegistrants } from '@/actions/dashboard';
import StatCards from './components/StatCards';
import PemudikTable from './components/PemudikTable';

type SearchParams = {
    page?: string;
    search?: string;
    status?: string;
    tujuan?: string;
};

export default async function DataPemudikPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
    const params = await searchParams;
    const page = parseInt(params.page || '1');
    const search = params.search || '';
    const status = params.status || 'All';
    const tujuan = params.tujuan || 'All';

    // Parallel fetch for optimal performance
    const [statsData, tableData] = await Promise.all([
        getDashboardStats(),
        getRegistrants(page, 10, search, status, tujuan, false)
    ]);

    const defaultStats = { total: 0, totalMain: 0, totalFamily: 0, verified: 0 };
    const stats = statsData ? statsData.stats : defaultStats;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Data Pemudik</h2>
                <p className="text-slate-500 font-medium">Monitoring, verifikasi dan kelola data pendaftaran mudik gratis.</p>
            </div>

            {/* Summary Cards */}
            <StatCards stats={stats} />

            {/* Data Table */}
            <PemudikTable
                initialData={tableData.registrants}
                currentPage={tableData.currentPage}
                totalPages={tableData.totalPages}
                totalRegistrants={tableData.total}
            />
        </div>
    );
}
