import React, { useState } from 'react';
import { Search, MapPin, Check, Filter, Download, User, Eye, Phone, Calendar, Plus, Edit, Trash2, Users, ChevronDown } from 'lucide-react';
import { deleteRegistrant } from '@/actions/dashboard';
import RegistrantFormModal from './RegistrantFormModal';

const DESTINATIONS = [
    'All',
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

type RegistrantsManagerProps = {
    registrants: any[];
    loading: boolean;
    currentPage: number;
    totalPages: number;
    totalRegistrants: number;
    onPageChange: (page: number) => void;
    filters: {
        search: string;
        status: string;
        tujuan: string;
    };
    onFilterChange: (key: 'search' | 'status' | 'tujuan', value: string) => void;
    onExport: () => void;
    isExporting: boolean;
    onVerifyClick: (registrant: any) => void;
    onRefresh: () => void;
};

export default function RegistrantsManager({
    registrants,
    loading,
    currentPage,
    totalPages,
    totalRegistrants,
    onPageChange,
    filters,
    onFilterChange,
    onExport,
    isExporting,
    onVerifyClick,
    onRefresh
}: RegistrantsManagerProps) {
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const [showTujuanDropdown, setShowTujuanDropdown] = useState(false);
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingRegistrant, setEditingRegistrant] = useState<any>(null);

    const getStatusBadge = (status: string) => {
        const styles = status === 'Approved' ? 'bg-green-100 text-green-700' :
            status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                status === 'Rejected' ? 'bg-red-100 text-red-700' :
                    'bg-slate-100 text-slate-700';
        return (
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${styles}`}>
                {status}
            </div>
        );
    };

    const handleDelete = async (id: string, name: string) => {
        if (confirm(`Apakah anda yakin ingin menghapus data "${name}"? Tindakan ini tidak dapat dibatalkan.`)) {
            const res = await deleteRegistrant(id);
            if (res.success) {
                onRefresh();
            } else {
                alert(res.error);
            }
        }
    };

    return (
        <div className="space-y-4 animate-in fade-in duration-300">
            {/* Compact Header & Toolbar */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Data Pemudik</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Kelola data pendaftar mudik gratis</p>
                    </div>

                    <div className="flex gap-2 w-full lg:w-auto">
                        <button
                            onClick={() => setShowFormModal(true)}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-all w-full lg:w-auto"
                        >
                            <Plus size={14} strokeWidth={2.5} />
                            Tambah
                        </button>

                        <button
                            onClick={onExport}
                            disabled={isExporting}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full lg:w-auto"
                        >
                            {isExporting ? (
                                <>
                                    <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Export...
                                </>
                            ) : (
                                <>
                                    <Download size={14} strokeWidth={2.5} />
                                    Export
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Compact Filters */}
                <div className="flex flex-col md:flex-row gap-2 mt-3">
                    {/* Search */}
                    <div className="relative group flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Cari nama, NIK, atau HP..."
                            value={filters.search}
                            onChange={(e) => onFilterChange('search', e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-normal text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Tujuan Filter */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowTujuanDropdown(!showTujuanDropdown);
                                setShowFilterDropdown(false);
                            }}
                            className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-all min-w-[140px] justify-between ${filters.tujuan !== 'All'
                                ? 'bg-blue-50 border-blue-200 text-blue-700'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            <div className="flex items-center gap-1.5">
                                <MapPin size={14} />
                                <span className="truncate text-xs">{filters.tujuan === 'All' ? 'Tujuan' : filters.tujuan}</span>
                            </div>
                            <ChevronDown size={12} className={`transition-transform ${showTujuanDropdown ? 'rotate-180' : ''}`} />
                        </button>

                        {showTujuanDropdown && (
                            <div className="absolute top-full mt-1 right-0 w-64 max-h-72 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg z-50 p-1 animate-in fade-in zoom-in-95 duration-150">
                                {DESTINATIONS.map(tujuan => (
                                    <button
                                        key={tujuan}
                                        onClick={() => { onFilterChange('tujuan', tujuan); setShowTujuanDropdown(false); }}
                                        className={`w-full text-left px-3 py-2 text-xs font-normal rounded-md flex items-center justify-between transition-all ${filters.tujuan === tujuan
                                            ? 'bg-blue-50 text-blue-700 font-medium'
                                            : 'text-slate-600 hover:bg-slate-50'
                                            }`}
                                    >
                                        {tujuan === 'All' ? 'Semua Tujuan' : tujuan}
                                        {filters.tujuan === tujuan && <Check size={12} className="text-blue-600" strokeWidth={3} />}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowFilterDropdown(!showFilterDropdown);
                                setShowTujuanDropdown(false);
                            }}
                            className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-all min-w-[120px] justify-between ${filters.status !== 'All'
                                ? 'bg-blue-50 border-blue-200 text-blue-700'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            <div className="flex items-center gap-1.5">
                                <Filter size={14} />
                                <span className="text-xs">{filters.status === 'All' ? 'Status' : filters.status}</span>
                            </div>
                            <ChevronDown size={12} className={`transition-transform ${showFilterDropdown ? 'rotate-180' : ''}`} />
                        </button>

                        {showFilterDropdown && (
                            <div className="absolute top-full mt-1 right-0 w-44 bg-white border border-slate-200 rounded-lg shadow-lg z-50 p-1 animate-in fade-in zoom-in-95 duration-150">
                                {['All', 'Approved', 'Pending', 'Rejected'].map(status => (
                                    <button
                                        key={status}
                                        onClick={() => { onFilterChange('status', status); setShowFilterDropdown(false); }}
                                        className={`w-full text-left px-3 py-2 text-xs font-normal rounded-md flex items-center justify-between transition-all ${filters.status === status
                                            ? 'bg-blue-50 text-blue-700 font-medium'
                                            : 'text-slate-600 hover:bg-slate-50'
                                            }`}
                                    >
                                        {status === 'All' ? 'Semua Status' : status}
                                        {filters.status === status && <Check size={12} className="text-blue-600" strokeWidth={3} />}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Compact Table Container */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="hidden lg:block overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50">
                                <th className="px-4 py-3 text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    #
                                </th>
                                <th className="px-4 py-3 text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    Nama Pendaftar
                                </th>
                                <th className="px-4 py-3 text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    NIK
                                </th>
                                <th className="px-4 py-3 text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    Tujuan
                                </th>
                                <th className="px-4 py-3 text-center text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    Tanggal
                                </th>
                                <th className="px-4 py-3 text-center text-[10px] font-semibold text-slate-600 uppercase tracking-wide">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                // SKELETON LOADING STATE
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={`skeleton-${i}`} className="border-b border-slate-100 animate-pulse bg-white">
                                        <td className="px-4 py-3">
                                            <div className="w-7 h-7 bg-slate-100 rounded-lg"></div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-9 h-9 bg-slate-100 rounded-lg"></div>
                                                <div className="flex-1 space-y-2">
                                                    <div className="h-2.5 bg-slate-100 rounded w-24"></div>
                                                    <div className="h-2 bg-slate-50 rounded w-16"></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="h-5 bg-slate-100 rounded w-28"></div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-3 h-3 bg-slate-100 rounded-full"></div>
                                                <div className="h-2.5 bg-slate-100 rounded w-20"></div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <div className="h-5 bg-slate-100 rounded-full w-16 mx-auto"></div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="space-y-1.5">
                                                <div className="h-2.5 bg-slate-100 rounded w-20"></div>
                                                <div className="h-2 bg-slate-50 rounded w-12"></div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-center gap-2">
                                                <div className="w-7 h-7 bg-slate-100 rounded-lg"></div>
                                                <div className="w-7 h-7 bg-slate-100 rounded-lg"></div>
                                                <div className="w-7 h-7 bg-slate-100 rounded-lg"></div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : registrants.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center bg-slate-50/30">
                                        <div className="flex flex-col items-center gap-2">
                                            <Users size={28} className="text-slate-300" />
                                            <p className="text-slate-500 font-normal text-xs">
                                                {filters.search || filters.tujuan !== 'All' || filters.status !== 'All'
                                                    ? 'Tidak ditemukan data'
                                                    : 'Belum ada data'}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                registrants.map((row: any, index: number) => (
                                    <tr
                                        key={row.id}
                                        className={`border-b border-slate-100 transition-colors group hover:bg-blue-50/40 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
                                            }`}
                                    >
                                        <td className="px-4 py-3">
                                            <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center font-semibold text-xs text-slate-600 group-hover:text-blue-700 transition-all">
                                                {(currentPage - 1) * 10 + index + 1}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-semibold text-xs shadow-sm">
                                                    {row.nama.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-medium text-slate-900 truncate group-hover:text-blue-700 transition-colors">
                                                        {row.nama}
                                                    </p>
                                                    <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                                                        <Phone size={9} />
                                                        <span>{row.phone}</span>
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-[10px] text-slate-700 font-mono bg-slate-100 group-hover:bg-blue-50 px-2 py-1 rounded font-normal">
                                                {row.nik}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <MapPin size={12} className="text-blue-500" />
                                                <span className="text-xs text-slate-700 font-normal">{row.tujuan}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            {getStatusBadge(row.status)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar size={11} className="text-slate-400" />
                                                <div className="flex flex-col">
                                                    <span className="text-[11px] font-normal text-slate-700">
                                                        {row.createdAt ? new Date(row.createdAt).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: '2-digit'
                                                        }) : '-'}
                                                    </span>
                                                    <span className="text-[9px] text-slate-400">
                                                        {row.createdAt ? new Date(row.createdAt).toLocaleTimeString('id-ID', {
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        }) : ''}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-center gap-1">
                                                <button
                                                    onClick={() => onVerifyClick(row)}
                                                    className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all"
                                                    title="Detail"
                                                >
                                                    <Eye size={14} strokeWidth={2} />
                                                </button>
                                                <button
                                                    onClick={() => { setEditingRegistrant(row); setShowFormModal(true); }}
                                                    className="p-1.5 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-all"
                                                    title="Edit"
                                                >
                                                    <Edit size={14} strokeWidth={2} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(row.id, row.nama)}
                                                    className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-all"
                                                    title="Hapus"
                                                >
                                                    <Trash2 size={14} strokeWidth={2} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card View */}
                <div className="lg:hidden p-4 space-y-4">
                    {loading ? (
                        // MOBILE SKELETON
                        Array.from({ length: 3 }).map((_, i) => (
                            <div key={`mob-skeleton-${i}`} className="bg-white p-5 rounded-3xl border border-slate-100 animate-pulse">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-100"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                                        <div className="h-3 bg-slate-50 rounded w-1/2"></div>
                                    </div>
                                    <div className="w-16 h-6 bg-slate-100 rounded-full"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="h-12 bg-slate-50 rounded-2xl"></div>
                                    <div className="h-12 bg-slate-50 rounded-2xl"></div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-10 flex-1 bg-slate-100 rounded-2xl"></div>
                                    <div className="h-10 w-12 bg-slate-100 rounded-2xl"></div>
                                    <div className="h-10 w-12 bg-slate-100 rounded-2xl"></div>
                                </div>
                            </div>
                        ))
                    ) : registrants.length === 0 ? (
                        <div className="text-center py-12">
                            <Users size={48} className="text-slate-200 mx-auto mb-3" />
                            <p className="text-slate-400 font-bold">Tidak ada data</p>
                        </div>
                    ) : (
                        registrants.map((row: any, index: number) => (
                            <div key={row.id} className="bg-slate-50 p-5 rounded-3xl border-2 border-slate-100 hover:border-blue-200 transition-all">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-black text-base shadow-lg shadow-blue-200">
                                        {row.nama.substring(0, 2).toUpperCase()}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-black text-slate-900 text-lg truncate">{row.nama}</p>
                                        <p className="text-xs text-slate-500 font-mono bg-white px-2 py-1 rounded inline-block mt-1">{row.nik}</p>
                                    </div>
                                    {getStatusBadge(row.status)}
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="bg-white p-3 rounded-2xl">
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">Tujuan</p>
                                        <p className="text-sm font-bold text-slate-700 flex items-center gap-1">
                                            <MapPin size={12} className="text-blue-500" />
                                            {row.tujuan}
                                        </p>
                                    </div>
                                    <div className="bg-white p-3 rounded-2xl">
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider mb-1">Tanggal</p>
                                        <p className="text-sm font-bold text-slate-700 flex items-center gap-1">
                                            <Calendar size={12} className="text-slate-400" />
                                            {row.createdAt ? new Date(row.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '-'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => onVerifyClick(row)}
                                        className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-2xl text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Eye size={16} />
                                        Detail
                                    </button>
                                    <button
                                        onClick={() => { setEditingRegistrant(row); setShowFormModal(true); }}
                                        className="py-3 px-4 bg-amber-600 text-white font-bold rounded-2xl text-sm hover:bg-amber-700 transition-all"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(row.id, row.nama)}
                                        className="py-3 px-4 bg-red-600 text-white font-bold rounded-2xl text-sm hover:bg-red-700 transition-all"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Compact Pagination */}
                <div className="p-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3 bg-slate-50/50">
                    <p className="text-xs text-slate-600 font-normal">
                        <span className="text-blue-600 font-semibold">{registrants.length}</span> dari <span className="text-blue-600 font-semibold">{totalRegistrants}</span> data
                        {totalPages > 1 && <span className="text-slate-400"> · Hal {currentPage}/{totalPages}</span>}
                    </p>
                    <div className="flex gap-2">
                        <button
                            disabled={currentPage <= 1 || loading}
                            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                            className={`px-3 py-1.5 border rounded-lg text-xs font-medium transition-all ${currentPage <= 1 || loading
                                ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                                : 'border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50'
                                }`}
                        >
                            Sebelumnya
                        </button>
                        <button
                            disabled={currentPage >= totalPages || loading}
                            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                            className={`px-3 py-1.5 border rounded-lg text-xs font-medium transition-all ${currentPage >= totalPages || loading
                                ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                                : 'border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50'
                                }`}
                        >
                            Selanjutnya
                        </button>
                    </div>
                </div>
            </div>

            {/* Form Modal */}
            {showFormModal && (
                <RegistrantFormModal
                    registrant={editingRegistrant}
                    onClose={() => { setShowFormModal(false); setEditingRegistrant(null); }}
                    onSuccess={() => {
                        setShowFormModal(false);
                        setEditingRegistrant(null);
                        onRefresh();
                    }}
                />
            )}
        </div>
    );
}
