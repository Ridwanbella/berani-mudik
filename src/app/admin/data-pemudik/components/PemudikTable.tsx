'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    Search, MapPin, Filter, Download, Eye,
    X, Users, ChevronDown, ChevronLeft,
    ChevronRight, Loader2, RefreshCw, Edit, Trash2, Printer
} from 'lucide-react';
import { getRegistrants, deleteRegistrant } from '@/actions/dashboard';
import RegistrantDetailModal from '../../components/RegistrantDetailModal';
import RegistrantFormModal from '../../components/RegistrantFormModal';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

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

type PemudikTableProps = {
    initialData: any[];
    currentPage: number;
    totalPages: number;
    totalRegistrants: number;
};

export default function PemudikTable({ initialData, currentPage, totalPages, totalRegistrants }: PemudikTableProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Filters State
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [status, setStatus] = useState(searchParams.get('status') || 'All');
    const [tujuan, setTujuan] = useState(searchParams.get('tujuan') || 'All');

    // UI State
    const [registrants, setRegistrants] = useState(initialData);
    const [loading, setLoading] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [isPrinting, setIsPrinting] = useState(false);
    const [detailModalId, setDetailModalId] = useState<string | null>(null);
    const [editRegistrant, setEditRegistrant] = useState<any | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [deletingName, setDeletingName] = useState<string>('');

    // Dropdown State
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showTujuanDropdown, setShowTujuanDropdown] = useState(false);

    // Sync with Props
    useEffect(() => {
        setRegistrants(initialData);
        setLoading(false);
    }, [initialData]);

    // Handle Filter Changes
    const updateFilters = (newSearch: string, newStatus: string, newTujuan: string) => {
        setLoading(true);
        const params = new URLSearchParams();
        if (newSearch) params.set('search', newSearch);
        if (newStatus !== 'All') params.set('status', newStatus);
        if (newTujuan !== 'All') params.set('tujuan', newTujuan);
        params.set('page', '1');
        router.push(`?${params.toString()}`, { scroll: false });
    };

    // debouncing search for real-time feel
    useEffect(() => {
        const timeout = setTimeout(() => {
            const currentSearch = searchParams.get('search') || '';
            if (search !== currentSearch) {
                updateFilters(search, status, tujuan);
            }
        }, 400);
        return () => clearTimeout(timeout);
    }, [search]);

    // Direct Filter Updates
    const handleStatusChange = (val: string) => {
        setStatus(val);
        updateFilters(search, val, tujuan);
    };

    const handleTujuanChange = (val: string) => {
        setTujuan(val);
        updateFilters(search, status, val);
    };

    const handlePageChange = (newPage: number) => {
        setLoading(true);
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', newPage.toString());
        router.push(`?${params.toString()}`, { scroll: false });
    };

    const handleRefresh = () => {
        setLoading(true);
        router.refresh();
    };

    // Export CSV Logic
    const handleExport = async () => {
        setIsExporting(true);
        try {
            const res = await getRegistrants(1, -1, search, status, tujuan, true);
            if (res.registrants) {
                const headers = ['Kode Booking', 'Status', 'NIK', 'Nama Lengkap', 'Hubungan', 'No HP', 'Tujuan', 'Alamat', 'Tanggal Daftar'];
                const rows = res.registrants.map((r: any) => [
                    r.bookingCode,
                    r.status,
                    `'${r.nik}`,
                    r.nama,
                    r.hubungan || 'Kepala Keluarga',
                    r.phone,
                    r.tujuan,
                    r.alamat_saat_ini,
                    new Date(r.createdAt).toLocaleDateString('id-ID')
                ]);

                const csvContent = [
                    headers.join(','),
                    ...rows.map((row: any[]) => row.map(cell => `"${cell || ''}"`).join(','))
                ].join('\n');

                const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.setAttribute('href', url);
                link.setAttribute('download', `Data_Pemudik_${new Date().toISOString().split('T')[0]}.csv`);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        } catch (error) {
            console.error("Export failed", error);
        } finally {
            setIsExporting(false);
        }
    };

    // Export PDF Logic
    const handleExportPDF = async () => {
        setIsPrinting(true);
        try {
            // Fetch ALL data matching filters (page 1, limit -1)
            const res = await getRegistrants(1, -1, search, status, tujuan, true);

            if (res.registrants && res.registrants.length > 0) {
                const doc = new jsPDF('l', 'mm', 'a4'); // Landscape for more columns

                // Title
                doc.setFontSize(18);
                doc.text('Laporan Data Pemudik', 14, 20);
                doc.setFontSize(10);
                doc.text(`Dicetak pada: ${new Date().toLocaleString('id-ID')}`, 14, 28);

                // Filter Info
                let filterText = 'Filter: ';
                if (status !== 'All') filterText += `Status ${status}, `;
                if (tujuan !== 'All') filterText += `Tujuan ${tujuan}, `;
                if (search) filterText += `Pencarian "${search}"`;
                if (filterText === 'Filter: ') filterText += 'Semua Data';

                doc.text(filterText, 14, 34);

                const tableBody = res.registrants.map((r: any, index: number) => [
                    index + 1,
                    r.bookingCode,
                    r.nik,
                    r.nama,
                    r.hubungan || 'KK',
                    r.tujuan,
                    r.status,
                    r.passengerCount || 1
                ]);

                autoTable(doc, {
                    startY: 40,
                    head: [['No', 'Kode Booking', 'NIK', 'Nama', 'Hubungan', 'Tujuan', 'Status', 'Jml']],
                    body: tableBody,
                    theme: 'grid',
                    headStyles: { fillColor: [41, 128, 185], textColor: 255 },
                    styles: { fontSize: 8, cellPadding: 2 },
                    columnStyles: {
                        0: { cellWidth: 10, halign: 'center' },
                        1: { cellWidth: 25, fontStyle: 'bold' },
                        2: { cellWidth: 30 }, // NIK
                        5: { cellWidth: 40 }, // Tujuan
                        7: { cellWidth: 10, halign: 'center' } // Jumlah
                    }
                });

                doc.save(`laporan-pemudik-${new Date().toISOString().split('T')[0]}.pdf`);
            } else {
                alert("Tidak ada data untuk dicetak.");
            }
        } catch (error) {
            console.error("PDF Export failed", error);
            alert("Gagal mencetak PDF.");
        } finally {
            setIsPrinting(false);
        }
    };

    // Delete Logic
    const handleDelete = async () => {
        if (!deletingId) return;
        setLoading(true);
        try {
            const res = await deleteRegistrant(deletingId);
            if (res.success) handleRefresh();
        } finally {
            setDeletingId(null);
            setDeletingName('');
            setLoading(false);
        }
    };

    const getStatusBadge = (s: string) => {
        const styles = s === 'Approved' ? 'bg-green-100 text-green-700 border-green-200' :
            s === 'Pending' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                s === 'Rejected' ? 'bg-red-100 text-red-700 border-red-200' :
                    'bg-slate-100 text-slate-700 border-slate-200';

        const label = s === 'Approved' ? 'Disetujui' :
            s === 'Pending' ? 'Ditunda' :
                s === 'Rejected' ? 'Ditolak' : s;

        return (
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${styles}`}>
                {label}
            </span>
        );
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col animate-in fade-in duration-500">
            {/* Toolbar */}
            <div className="p-6 border-b border-slate-50 bg-white">
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
                    <div>
                        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                            Daftar Pemudik
                            {loading && <Loader2 className="animate-spin text-slate-300" size={16} />}
                        </h3>
                        <p className="text-[10px] text-slate-400 font-medium mt-1">
                            Total <span className="text-slate-900 font-bold">{totalRegistrants}</span> pendaftar utama
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
                        <div className="relative flex-1 sm:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari Nama, NIK, Kode Booking..."
                                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all placeholder:font-medium placeholder:text-slate-400"
                            />
                        </div>

                        <div className="flex gap-2">
                            <div className="relative">
                                <button
                                    onClick={() => {
                                        setShowTujuanDropdown(!showTujuanDropdown);
                                        setShowStatusDropdown(false);
                                    }}
                                    className={`h-full px-4 py-2.5 border rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all flex items-center gap-2 active:scale-95 ${tujuan !== 'All' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                                >
                                    <MapPin size={14} />
                                    <span className="max-w-[100px] truncate">{tujuan === 'All' ? 'Tujuan' : tujuan}</span>
                                    <ChevronDown size={14} className={`transition-transform ${showTujuanDropdown ? 'rotate-180' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {showTujuanDropdown && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                            className="absolute top-[110%] right-0 xl:left-0 w-64 max-h-72 overflow-y-auto bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 p-1.5"
                                        >
                                            <button onClick={() => { handleTujuanChange('All'); setShowTujuanDropdown(false); }} className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all hover:bg-slate-50 active:scale-98 ${tujuan === 'All' ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>Semua Tujuan</button>
                                            {DESTINATIONS.map(d => (
                                                <button key={d} onClick={() => { handleTujuanChange(d); setShowTujuanDropdown(false); }} className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all hover:bg-slate-50 active:scale-98 ${tujuan === d ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>{d}</button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="relative">
                                <button
                                    onClick={() => {
                                        setShowStatusDropdown(!showStatusDropdown);
                                        setShowTujuanDropdown(false);
                                    }}
                                    className={`h-full px-4 py-2.5 border rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all flex items-center gap-2 active:scale-95 ${status !== 'All' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                                >
                                    <Filter size={14} />
                                    <span>{status === 'All' ? 'Status' : (status === 'Pending' ? 'Ditunda' : status === 'Approved' ? 'Disetujui' : 'Ditolak')}</span>
                                    <ChevronDown size={14} className={`transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {showStatusDropdown && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                            className="absolute top-[110%] right-0 w-44 bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 p-1.5"
                                        >
                                            {[
                                                { val: 'All', label: 'Semua Status' },
                                                { val: 'Pending', label: 'Ditunda' },
                                                { val: 'Approved', label: 'Disetujui' },
                                                { val: 'Rejected', label: 'Ditolak' }
                                            ].map(s => (
                                                <button key={s.val} onClick={() => { handleStatusChange(s.val); setShowStatusDropdown(false); }} className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all hover:bg-slate-50 active:scale-98 ${status === s.val ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>{s.label}</button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <button onClick={handleRefresh} className="p-2.5 border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                            </button>

                            <button
                                onClick={handleExportPDF}
                                disabled={isPrinting}
                                className="px-5 py-2.5 bg-slate-100 text-slate-600 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all disabled:opacity-50 flex items-center gap-2"
                                title="Cetak PDF"
                            >
                                {isPrinting ? <Loader2 size={14} className="animate-spin" /> : <Printer size={14} />}
                                <span className="hidden lg:inline">Cetak</span>
                            </button>

                            <button
                                onClick={handleExport}
                                disabled={isExporting}
                                className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-slate-900/10"
                            >
                                {isExporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                                <span className="hidden lg:inline">CSV</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto no-scrollbar">
                <table className="w-full min-w-[1100px] border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest w-16">No.</th>
                            <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-32">Kode Booking</th>
                            <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Informasi Pemudik</th>
                            <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-48">Tujuan</th>
                            <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest w-28">Anggota</th>
                            <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest w-36">Status</th>
                            <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest w-36">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {registrants.length === 0 ? (
                            <tr><td colSpan={7} className="px-6 py-12 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">Data tidak ditemukan</td></tr>
                        ) : (
                            registrants.map((row, index) => (
                                <tr key={row.id} className="group hover:bg-blue-50/20 transition-colors">
                                    <td className="px-6 py-5 text-center text-[11px] font-black text-slate-300">
                                        {(currentPage - 1) * 10 + index + 1}.
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-black text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            {row.bookingCode}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-black text-xs shadow-md shadow-blue-200">
                                                {row.nama.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-[13px] group-hover:text-blue-700 transition-colors uppercase tracking-tight">{row.nama}</p>
                                                <p className="text-[10px] text-slate-400 font-bold tracking-widest mt-1">NIK: {row.nik}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2 text-slate-700">
                                            <MapPin size={14} className="text-red-500" />
                                            <span className="text-xs font-black">{row.tujuan}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="inline-flex flex-col items-center">
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full">
                                                <Users size={12} className="text-slate-500" />
                                                <span className="text-xs font-bold text-slate-700">{(row.passengerCount || 1) - 1}</span>
                                            </div>
                                            <p className="text-[8px] font-bold text-slate-300 uppercase mt-1">Total: {row.passengerCount || 1}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        {getStatusBadge(row.status)}
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center justify-center gap-1.5">
                                            <button onClick={() => setDetailModalId(row.id)} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Detail"><Eye size={16} /></button>
                                            <button onClick={() => setEditRegistrant(row)} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="Edit"><Edit size={16} /></button>
                                            <button onClick={() => { setDeletingId(row.id); setDeletingName(row.nama); }} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Hapus"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="p-5 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Halaman {currentPage} / {totalPages || 1}</span>
                <div className="flex gap-2">
                    <button disabled={currentPage <= 1 || loading} onClick={() => handlePageChange(currentPage - 1)} className="p-2 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 disabled:opacity-30 transition-all shadow-sm"><ChevronLeft size={20} /></button>
                    <button disabled={currentPage >= totalPages || loading} onClick={() => handlePageChange(currentPage + 1)} className="p-2 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 disabled:opacity-30 transition-all shadow-sm"><ChevronRight size={20} /></button>
                </div>
            </div>

            <AnimatePresence>
                {detailModalId && <RegistrantDetailModal registrantId={detailModalId} onClose={() => setDetailModalId(null)} />}
                {editRegistrant && <RegistrantFormModal registrant={editRegistrant} onClose={() => setEditRegistrant(null)} onSuccess={() => { setEditRegistrant(null); handleRefresh(); }} />}
                <DeleteConfirmationModal
                    isOpen={!!deletingId}
                    onClose={() => { setDeletingId(null); setDeletingName(''); }}
                    onConfirm={handleDelete}
                    title={deletingName}
                    description="Seluruh anggota keluarga dalam grup ini juga akan dihapus secara permanen."
                />
            </AnimatePresence>
        </div>
    );
}
