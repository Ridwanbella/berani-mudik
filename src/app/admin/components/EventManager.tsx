'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, Edit, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { getEventsAdmin, createEvent, toggleEventStatus, deleteEvent, updateEvent } from '@/actions/quota';
import ConfirmModal from './ConfirmModal';
import { useToast } from './ToastProvider';

export default function EventManager() {
    const toast = useToast();
    const [events, setEvents] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingEvent, setEditingEvent] = useState<any>(null);
    const [confirmAction, setConfirmAction] = useState<{ type: string; id: number; current?: any } | null>(null);

    const loadEvents = async () => {
        setIsLoading(true);
        const data = await getEventsAdmin();
        setEvents(data);
        setIsLoading(false);
    };

    useEffect(() => {
        loadEvents();
    }, []);

    const handleCreate = async (formData: FormData) => {
        const res = await createEvent(null, formData);
        if (res.success) {
            toast.success('Event Dibuat', 'Event mudik baru berhasil disimpan.');
            setShowModal(false);
            loadEvents();
        } else {
            toast.error('Gagal Membuat Event', res.message);
        }
    };

    const handleUpdate = async (formData: FormData) => {
        if (!editingEvent) return;
        const res = await updateEvent(editingEvent.id, formData);
        if (res.success) {
            toast.success('Event Diperbarui', 'Perubahan event berhasil disimpan.');
            setEditingEvent(null);
            loadEvents();
        } else {
            toast.error('Gagal Memperbarui', res.message);
        }
    };

    const handleToggle = async () => {
        if (!confirmAction) return;
        const { id, current } = confirmAction;
        await toggleEventStatus(id, !current);
        toast.info(current ? 'Event Dinonaktifkan' : 'Event Diaktifkan', current ? 'Pendaftaran kini ditutup.' : 'Event ini kini menerima pendaftaran.');
        loadEvents();
        setConfirmAction(null);
    };

    const handleDelete = async () => {
        if (!confirmAction) return;
        await deleteEvent(confirmAction.id);
        toast.success('Event Dihapus', 'Event beserta seluruh datanya telah dihapus.');
        loadEvents();
        setConfirmAction(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Daftar Event Mudik</h3>
                    <p className="text-slate-500 text-xs font-medium">Kelola periode mudik dan status pendaftaran.</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center text-sm"
                >
                    <Plus size={18} />
                    Buat Event Baru
                </button>
            </div>

            {isLoading ? (
                <div className="p-12 text-center text-slate-400">Loading events...</div>
            ) : events.length === 0 ? (
                <div className="p-12 text-center border border-dashed border-slate-200 rounded-2xl">
                    <p className="font-bold text-slate-500 mb-2">Belum ada event mudik.</p>
                    <button onClick={() => setShowModal(true)} className="text-blue-600 text-sm font-bold hover:underline">Buat Sekarang</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {events.map((event) => (
                        <div key={event.id} className={`bg-white rounded-2xl border shadow-sm p-5 transition-all ${event.isActive ? 'border-blue-200 shadow-md ring-1 ring-blue-100' : 'border-slate-100'}`}>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${event.isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-100 text-slate-400'}`}>
                                        <Calendar size={24} />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="text-lg font-bold text-slate-900 tracking-tight">{event.name}</h4>
                                            {event.isActive && (
                                                <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                                                    <CheckCircle2 size={10} /> Aktif
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                                            <span className="flex items-center gap-1.5">
                                                <Clock size={12} />
                                                {new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} - {new Date(event.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                            </span>
                                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                            <span>
                                                {event._count?.registrants || 0} Pendaftar
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 w-full md:w-auto">
                                    <button
                                        onClick={() => setConfirmAction({ type: 'toggleEvent', id: event.id, current: event.isActive })}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex-1 md:flex-none border ${event.isActive ? 'border-red-100 text-red-600 hover:bg-red-50' : 'border-green-100 text-green-600 hover:bg-green-50'}`}
                                    >
                                        {event.isActive ? 'Nonaktifkan' : 'Set Aktif'}
                                    </button>
                                    <button
                                        onClick={() => setEditingEvent(event)}
                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors border border-transparent hover:border-blue-100"
                                        title="Edit Event"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button
                                        onClick={() => setConfirmAction({ type: 'deleteEvent', id: event.id })}
                                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors border border-transparent hover:border-red-100"
                                        title="Hapus Event"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                        <h3 className="text-xl font-bold mb-6 text-slate-900">Buat Event Baru</h3>
                        <form action={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Event</label>
                                <input name="name" required placeholder="Contoh: Mudik Gratis 2026" className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300 font-bold" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mulai</label>
                                    <input name="startDate" type="date" required className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Selesai</label>
                                    <input name="endDate" type="date" required className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium" />
                                </div>
                            </div>
                            <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3">
                                <input type="checkbox" name="isActive" id="createActive" className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                                <div>
                                    <label htmlFor="createActive" className="block text-sm font-bold text-blue-900">Set sebagai Event Aktif</label>
                                    <p className="text-xs text-blue-600/80 mt-0.5 leading-relaxed">Event aktif sebelumnya akan otomatis dinonaktifkan.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all active:scale-95">Simpan Event</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {editingEvent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                        <h3 className="text-xl font-bold mb-6 text-slate-900">Edit Event</h3>
                        <form action={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Event</label>
                                <input name="name" required defaultValue={editingEvent.name} className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300 font-bold" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mulai</label>
                                    <input name="startDate" type="date" required defaultValue={new Date(editingEvent.startDate).toISOString().split('T')[0]} className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Selesai</label>
                                    <input name="endDate" type="date" required defaultValue={new Date(editingEvent.endDate).toISOString().split('T')[0]} className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium" />
                                </div>
                            </div>
                            <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3">
                                <input type="checkbox" name="isActive" id="editActive" defaultChecked={editingEvent.isActive} className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                                <div>
                                    <label htmlFor="editActive" className="block text-sm font-bold text-blue-900">Set sebagai Event Aktif</label>
                                    <p className="text-xs text-blue-600/80 mt-0.5 leading-relaxed">Event aktif sebelumnya akan otomatis dinonaktifkan.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setEditingEvent(null)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all active:scale-95">Simpan Perubahan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={async () => {
                    if (confirmAction?.type === 'toggleEvent') await handleToggle();
                    if (confirmAction?.type === 'deleteEvent') await handleDelete();
                }}
                title={
                    confirmAction?.type === 'toggleEvent' ? (confirmAction.current ? 'Nonaktifkan Event?' : 'Aktifkan Event?') :
                        'Hapus Event?'
                }
                description={
                    confirmAction?.type === 'toggleEvent' ? (confirmAction.current ? 'Pendaftaran untuk event ini akan ditutup.' : 'Event lain yang sedang aktif akan otomatis dinonaktifkan.') :
                        'Semua data terkait event ini (pendaftar, rute, lokasi) akan dihapus permanen.'
                }
                variant={confirmAction?.type === 'toggleEvent' && !confirmAction.current ? 'success' : 'danger'}
                confirmText={
                    confirmAction?.type === 'toggleEvent' ? (confirmAction.current ? 'Ya, Nonaktifkan' : 'Ya, Aktifkan') :
                        'Hapus Sekarang'
                }
            />
        </div>
    );
}
