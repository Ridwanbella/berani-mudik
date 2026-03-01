import React, { useState } from 'react';
import { Check, X, Eye, FileText, CheckCircle2, ShieldCheck, Phone, MapPin, Users, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

type VerificationTableProps = {
    registrants: any[];
    loading: boolean;
    currentPage: number;
    totalPages?: number;
    totalRegistrants: number;
    onApprove: (registrant: any) => void;
    onReject: (registrant: any) => void;
    onViewKtp: (registrant: any) => void;
    onPageChange?: (page: number) => void;
};

export default function VerificationTable({
    registrants,
    loading,
    currentPage,
    totalPages = 1,
    totalRegistrants,
    onApprove,
    onReject,
    onViewKtp,
    onPageChange
}: VerificationTableProps) {
    const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null);

    const formatDate = (date: any) => {
        if (!date) return '-';
        return new Date(date).toLocaleDateString('id-ID', {
            day: '2-digit', month: 'short', year: 'numeric'
        });
    };

    const getInitials = (name: string) => name?.substring(0, 2).toUpperCase() || '??';

    if (loading) {
        return (
            <div className="p-16 text-center">
                <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex gap-4 animate-pulse">
                            <div className="w-8 h-8 bg-slate-100 rounded-lg"></div>
                            <div className="w-24 h-8 bg-slate-100 rounded-lg"></div>
                            <div className="flex-1 h-8 bg-slate-100 rounded-lg"></div>
                            <div className="w-32 h-8 bg-slate-100 rounded-lg"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (registrants.length === 0) {
        return (
            <div className="p-16 text-center">
                <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-5 border border-green-100">
                    <ShieldCheck className="text-green-500" size={36} />
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Semua Bersih! 🎉</h3>
                <p className="text-slate-400 text-sm font-medium">Tidak ada pendaftar yang menunggu verifikasi saat ini.</p>
            </div>
        );
    }

    return (
        <>
            <div className="overflow-x-auto w-full">
                <table className="w-full min-w-[1100px] border-collapse">
                    <thead>
                        <tr className="bg-slate-50/70 border-b border-slate-100">
                            <th className="px-5 py-3.5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest w-12">No.</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-28">Booking</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Pemudik</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-40">Info Pribadi</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-32">Kontak</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-32">Tujuan</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-48">Keluarga</th>
                            <th className="px-5 py-3.5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest w-32">Berkas</th>
                            <th className="px-5 py-3.5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest w-28">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {registrants.map((row: any, index: number) => {
                            const familyMembers = row.groupMembers || [];
                            const rowNumber = (currentPage - 1) * 10 + index + 1;

                            return (
                                <tr key={row.id} className="group hover:bg-blue-50/30 transition-colors">
                                    <td className="px-5 py-4 align-top text-center text-[11px] font-black text-slate-300">
                                        {rowNumber}.
                                    </td>

                                    <td className="px-5 py-4 align-top">
                                        <div className="flex flex-col gap-1 items-start">
                                            <span className="inline-flex px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-black text-slate-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all font-mono">
                                                {row.bookingCode || 'BM26-XXXX'}
                                            </span>
                                            <span className="text-[9px] text-slate-400 font-medium">Mudik Gratis Terpadu</span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top">
                                        <div className="flex items-start gap-3">
                                            <div className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs text-white shadow-sm shrink-0 ${row.jenisKelamin === 'Laki-laki' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                                {getInitials(row.nama)}
                                            </div>
                                            <div className="flex flex-col min-w-[120px]">
                                                <span className="text-xs font-black text-slate-900 group-hover:text-blue-700 transition-colors">{row.nama}</span>
                                                <span className="text-[10px] text-slate-500 font-mono mt-0.5">NIK: {row.nik}</span>
                                                <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase">
                                                    {row.jenisKelamin}
                                                </span>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top">
                                        <div className="flex flex-col min-w-[120px]">
                                            <span className="text-[11px] font-black text-slate-700 uppercase tracking-wider">{row.tempat_lahir || '-'}</span>
                                            <span className="text-[10px] font-bold text-slate-500 mb-2">{formatDate(row.tanggal_lahir)}</span>

                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">DOMISILI</span>
                                            <span className="text-[11px] font-medium text-slate-700 line-clamp-2 leading-relaxed mt-0.5">{row.alamat_saat_ini || '-'}</span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top">
                                        <div className="flex flex-col items-start gap-1.5">
                                            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5 min-w-[100px]">
                                                <Phone size={12} className="text-slate-400" />
                                                {row.phone}
                                            </span>
                                            <a
                                                href={`https://wa.me/${row.phone?.replace(/^0/, '62')}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-[9px] font-black uppercase tracking-wider hover:bg-green-500 hover:text-white transition-colors group/wa"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 group-hover/wa:bg-white" /> WhatsApp
                                            </a>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top">
                                        <div className="flex items-center gap-1.5 min-w-[100px]">
                                            <MapPin size={12} className="text-blue-500 shrink-0" />
                                            <span className="text-[11px] font-black text-slate-700">{row.tujuan}</span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top">
                                        <div className="flex flex-col gap-3 items-start">
                                            {/* Total count */}
                                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl group-hover:bg-white transition-colors">
                                                <Users size={12} className="text-slate-400" />
                                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-wider">{familyMembers.length} Anggota</span>
                                            </div>
                                            {/* Member list */}
                                            {familyMembers.length === 0 ? (
                                                <span className="text-[11px] text-slate-400 font-bold italic mix-blend-multiply">--Kosong--</span>
                                            ) : familyMembers.map((fam: any, fi: number) => (
                                                <div key={fi} className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50/50 group-hover:bg-white border border-transparent group-hover:border-slate-100 transition-colors w-full">
                                                    {/* Avatar */}
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[11px] text-white shadow-sm shrink-0 ${fam.jenisKelamin === 'Laki-laki' ? 'bg-blue-400' : 'bg-pink-400'}`}>
                                                        {fam.nama?.substring(0, 2).toUpperCase()}
                                                    </div>
                                                    {/* Info */}
                                                    <div className="flex flex-col min-w-0">
                                                        <span className="text-[11px] font-black text-slate-900 group-hover:text-blue-700 transition-colors truncate max-w-[130px]" title={fam.nama}>{fam.nama}</span>
                                                        <span className="text-[10px] text-slate-400 font-mono mt-0.5">NIK: {fam.nik}</span>
                                                        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                                                            <span className="text-[9px] font-black uppercase text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                                                                {fam.jenisKelamin}
                                                            </span>
                                                            <span className="text-[9px] font-bold uppercase text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-100">
                                                                {fam.hubungan || 'Keluarga'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top w-[180px]">
                                        <div className="flex flex-col gap-2 relative">
                                            <button
                                                onClick={() => setPreviewImage({ url: row.ktpUrl, title: `KTP Utama - ${row.nama}` })}
                                                className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 border border-slate-200 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-xl text-[10px] font-black uppercase transition-all whitespace-nowrap group/btn shadow-sm"
                                            >
                                                <span className="flex items-center gap-1.5"><Eye size={12} className="text-blue-500 group-hover/btn:text-blue-600" /> KTP Utama</span>
                                            </button>

                                            <button
                                                onClick={() => row.kkUrl && setPreviewImage({ url: row.kkUrl, title: `Kartu Keluarga - ${row.nama}` })}
                                                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase transition-all whitespace-nowrap border shadow-sm ${row.kkUrl ? 'bg-slate-50 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 group/btn' : 'bg-slate-50/50 border-dashed border-slate-200 text-slate-400 cursor-not-allowed'}`}
                                                disabled={!row.kkUrl}
                                            >
                                                <FileText size={12} className={row.kkUrl ? "text-indigo-500 group-hover/btn:text-indigo-600" : "text-slate-300"} />
                                                KK {row.kkUrl ? '' : '(Kosong)'}
                                            </button>

                                            {familyMembers.map((fam: any, fi: number) => (
                                                <button
                                                    key={`fam-${fi}`}
                                                    onClick={() => fam.ktpUrl && setPreviewImage({ url: fam.ktpUrl, title: `KTP Anggota - ${fam.nama}` })}
                                                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase transition-all whitespace-nowrap border shadow-sm ${fam.ktpUrl ? 'bg-slate-50 border-slate-200 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-700 text-slate-600 group/btn' : 'bg-slate-50/50 border-dashed border-slate-200 text-slate-400 cursor-not-allowed'}`}
                                                    disabled={!fam.ktpUrl}
                                                >
                                                    <span className="flex items-center gap-1.5"><Eye size={12} className={fam.ktpUrl ? "text-purple-500 group-hover/btn:text-purple-600" : "text-slate-300"} /> KTP {fam.nama?.split(' ')[0]}</span>
                                                    {!fam.ktpUrl && <span className="text-[8px] italic text-slate-400">- Kosong</span>}
                                                </button>
                                            ))}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 align-top text-center w-[120px]">
                                        <div className="flex flex-col gap-2">
                                            <button
                                                onClick={() => onApprove(row)}
                                                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-green-50 text-green-700 border border-green-200 hover:bg-green-500 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm"
                                            >
                                                <Check size={14} strokeWidth={3} /> SETUJUI
                                            </button>
                                            <button
                                                onClick={() => onReject(row)}
                                                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-white hover:bg-red-50 hover:bg-red-50 text-red-600 border border-slate-200 hover:border-red-200 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm"
                                            >
                                                <X size={14} strokeWidth={3} /> TOLAK
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* ── PAGINATION ── */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">
                    Hal. {currentPage} / {totalPages || 1}
                    <span className="ml-2 text-slate-300">({totalRegistrants} total)</span>
                </span>
                <div className="flex gap-2">
                    <button
                        disabled={currentPage <= 1 || loading}
                        onClick={() => onPageChange && onPageChange(currentPage - 1)}
                        className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-30 transition-all shadow-sm"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    {/* Page numbers */}
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const pageNum = Math.max(1, Math.min(currentPage - 2, totalPages - 4)) + i;
                        if (pageNum > totalPages || pageNum < 1) return null;
                        return (
                            <button
                                key={pageNum}
                                onClick={() => onPageChange && onPageChange(pageNum)}
                                disabled={loading}
                                className={`w-9 h-9 rounded-xl text-xs font-black transition-all ${pageNum === currentPage ? 'bg-slate-900 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                            >
                                {pageNum}
                            </button>
                        );
                    })}
                    <button
                        disabled={currentPage >= totalPages || loading}
                        onClick={() => onPageChange && onPageChange(currentPage + 1)}
                        className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-30 transition-all shadow-sm"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Simple Image Lightbox Modal */}
            {
                previewImage && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setPreviewImage(null)} />
                        <div className="relative bg-white rounded-2xl p-2 w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh]">
                            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 shrink-0">
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">{previewImage.title}</h3>
                                <button onClick={() => setPreviewImage(null)} className="p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-500 rounded-lg transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="relative flex-1 bg-slate-100 rounded-b-xl overflow-auto flex justify-center items-center min-h-[300px] p-4">
                                {previewImage.url ? (
                                    previewImage.url.toLowerCase().endsWith('.pdf') ? (
                                        <iframe src={`${previewImage.url}#toolbar=0`} className="w-full h-[70vh] rounded-lg bg-white" />
                                    ) : (
                                        <img src={previewImage.url} alt="Preview" className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-sm" />
                                    )
                                ) : (
                                    <p className="text-slate-400 font-medium text-sm">Dokumen tidak dapat dimuat.</p>
                                )}
                            </div>
                        </div>
                    </div>
                )
            }
        </>
    );
}
