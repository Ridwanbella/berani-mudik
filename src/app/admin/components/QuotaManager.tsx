import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, Edit, Trash2, MapPin } from 'lucide-react';
import { getEventsAdmin, createEvent, toggleEventStatus, addDestination, updateEvent, deleteEvent, updateDestination, deleteDestination } from '@/actions/quota';
import ConfirmModal from './ConfirmModal';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuotaManager() {
    const [eventsData, setEventsData] = useState<any[]>([]);
    const [isLoadingEvents, setIsLoadingEvents] = useState(false);
    const [showEventModal, setShowEventModal] = useState(false);
    const [showDestinationModal, setShowDestinationModal] = useState<number | null>(null);
    const [editingEvent, setEditingEvent] = useState<any>(null);
    const [editingDestination, setEditingDestination] = useState<{ eventId: number; dest: any } | null>(null);
    const [confirmAction, setConfirmAction] = useState<{ type: string; id: number; current?: any } | null>(null);

    // Fetch Events logic
    useEffect(() => {
        const loadEvents = async () => {
            setIsLoadingEvents(true);
            const data = await getEventsAdmin();
            setEventsData(data);
            setIsLoadingEvents(false);
        };
        loadEvents();
    }, []);

    const handleCreateEvent = async (formData: FormData) => {
        const res = await createEvent(null, formData);
        if (res.success) {
            setShowEventModal(false);
            const data = await getEventsAdmin();
            setEventsData(data);
        } else {
            alert(res.message);
        }
    };

    const handleToggleEvent = async () => {
        if (!confirmAction) return;
        const { id, current } = confirmAction;
        await toggleEventStatus(id, !current);
        const data = await getEventsAdmin();
        setEventsData(data);
        setConfirmAction(null);
    };

    const handleUpdateEvent = async (formData: FormData) => {
        if (!editingEvent) return;
        const res = await updateEvent(editingEvent.id, formData);
        if (res.success) {
            setEditingEvent(null);
            const data = await getEventsAdmin();
            setEventsData(data);
        } else {
            alert(res.message);
        }
    };

    const handleDeleteEvent = async () => {
        if (!confirmAction) return;
        const res = await deleteEvent(confirmAction.id);
        if (res.success) {
            const data = await getEventsAdmin();
            setEventsData(data);
            setConfirmAction(null);
        } else {
            alert(res.message);
        }
    };

    const handleUpdateDestination = async (formData: FormData) => {
        if (!editingDestination) return;
        const res = await updateDestination(editingDestination.dest.id, formData);
        if (res.success) {
            setEditingDestination(null);
            const data = await getEventsAdmin();
            setEventsData(data);
        } else {
            alert(res.message);
        }
    };

    const handleDeleteDestination = async () => {
        if (!confirmAction) return;
        const res = await deleteDestination(confirmAction.id);
        if (res.success) {
            const data = await getEventsAdmin();
            setEventsData(data);
            setConfirmAction(null);
        } else {
            alert(res.message);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Manajemen Event & Kuota</h3>
                    <p className="text-slate-500 text-xs font-medium">Kelola periode mudik, tujuan, dan alokasi kursi.</p>
                </div>
                <button
                    onClick={() => setShowEventModal(true)}
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center text-sm"
                >
                    <Plus size={18} />
                    Buat Event Baru
                </button>
            </div>

            {isLoadingEvents ? (
                <div className="p-12 text-center text-slate-400">Loading events...</div>
            ) : eventsData.length === 0 ? (
                <div className="p-12 text-center border border-dashed border-slate-200 rounded-2xl">
                    <p className="font-bold text-slate-500 mb-2">Belum ada event mudik.</p>
                    <button onClick={() => setShowEventModal(true)} className="text-blue-600 text-sm font-bold hover:underline">Buat Sekarang</button>
                </div>
            ) : (
                <div className="space-y-4">
                    {eventsData.map(event => (
                        <div key={event.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${event.isActive ? 'border-blue-200 shadow-md ring-1 ring-blue-100' : 'border-slate-100'}`}>
                            <div className="p-4 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/30">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${event.isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-100 text-slate-400'}`}>
                                        <Calendar size={20} />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h4 className="text-base font-bold text-slate-900 tracking-tight">{event.name}</h4>
                                            {event.isActive && <span className="bg-green-100 text-green-700 text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider">Aktif</span>}
                                        </div>
                                        <p className="text-[10px] text-slate-400 mt-0.5 font-bold flex items-center gap-1.5 uppercase tracking-tight">
                                            <Clock size={10} />
                                            {new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} - {new Date(event.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 w-full md:w-auto">
                                    <button
                                        onClick={() => setEditingEvent(event)}
                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        title="Edit Event"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => setConfirmAction({ type: 'deleteEvent', id: event.id })}
                                        className="p-2 text-slate-400 hover:text-red-50 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Hapus Event"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => setConfirmAction({ type: 'toggleEvent', id: event.id, current: event.isActive })}
                                        className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex-1 md:flex-none border ${event.isActive ? 'border-red-100 text-red-500 hover:bg-red-50' : 'border-green-100 text-green-600 hover:bg-green-50'}`}
                                    >
                                        {event.isActive ? 'Nonaktifkan' : 'Aktifkan Event'}
                                    </button>
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="flex justify-between items-center mb-3">
                                    <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] flex items-center gap-2">
                                        <MapPin size={14} className="text-blue-500" /> Daftar Tujuan & Kuota
                                    </h5>
                                    <button
                                        onClick={() => setShowDestinationModal(event.id)}
                                        className="text-[10px] font-black uppercase tracking-wider text-blue-600 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg transition-colors"
                                    >
                                        + Tambah Tujuan
                                    </button>
                                </div>

                                <div className="border border-slate-100 rounded-xl overflow-hidden overflow-x-auto">
                                    <table className="w-full text-left text-xs min-w-[600px]">
                                        <thead className="bg-slate-50/50">
                                            <tr>
                                                <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-[9px]">Tujuan</th>
                                                <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-[9px] text-center">Kuota</th>
                                                <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-[9px] text-center">Terisi</th>
                                                <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-[9px] text-center">Sisa</th>
                                                <th className="px-4 py-2 font-black text-slate-400 uppercase tracking-widest text-[9px] text-center">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {event.destinations.map((dest: any) => (
                                                <tr key={dest.id} className="hover:bg-slate-50/30 transition-colors">
                                                    <td className="px-4 py-2.5 font-bold text-slate-700">{dest.name}</td>
                                                    <td className="px-4 py-2.5 text-center font-black text-slate-900">{dest.quota}</td>
                                                    <td className="px-4 py-2.5 text-center font-bold text-slate-500">{dest.used}</td>
                                                    <td className={`px-4 py-2.5 text-center font-black ${dest.remaining > 0 ? 'text-green-600' : 'text-red-500'}`}>{dest.remaining}</td>
                                                    <td className="px-4 py-2.5 text-center">
                                                        <div className="flex items-center justify-center gap-1">
                                                            <button
                                                                onClick={() => setEditingDestination({ eventId: event.id, dest })}
                                                                className="p-1.5 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit size={14} />
                                                            </button>
                                                            <button
                                                                onClick={() => setConfirmAction({ type: 'deleteDestination', id: dest.id })}
                                                                className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                                                title="Hapus"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            {event.destinations.length === 0 && (
                                                <tr><td colSpan={5} className="p-4 text-center text-slate-300 italic text-[10px]">Belum ada tujuan aktif</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Event Modal */}
            {showEventModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900">Buat Event Baru</h3>
                        <form action={handleCreateEvent} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Event</label>
                                <input name="name" required placeholder="Contoh: Mudik Gratis 2026" className="w-full border rounded-xl p-3 text-slate-900" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Mulai</label>
                                    <input name="startDate" type="date" required className="w-full border rounded-xl p-3 text-slate-900" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Selesai (Deadline)</label>
                                    <input name="endDate" type="date" required className="w-full border rounded-xl p-3 text-slate-900" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" name="isActive" id="active" className="w-5 h-5" />
                                <label htmlFor="active" className="font-bold text-slate-700">Set sebagai Event Aktif</label>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setShowEventModal(false)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Destination Modal */}
            {showDestinationModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900">Tambah Tujuan</h3>
                        <form action={async (formData) => {
                            if (!showDestinationModal) return;
                            formData.append('eventId', showDestinationModal.toString());
                            await addDestination(null, formData);
                            setShowDestinationModal(null);
                            const data = await getEventsAdmin();
                            setEventsData(data);
                        }} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Tujuan</label>
                                <input name="name" required placeholder="Contoh: Surabaya" className="w-full border rounded-xl p-3 text-slate-900" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Kuota Kursi</label>
                                <input name="quota" type="number" required min="1" placeholder="100" className="w-full border rounded-xl p-3 text-slate-900" />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setShowDestinationModal(null)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Event Modal */}
            {editingEvent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900">Edit Event</h3>
                        <form action={handleUpdateEvent} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Event</label>
                                <input name="name" required defaultValue={editingEvent.name} className="w-full border rounded-xl p-3 text-slate-900" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Mulai</label>
                                    <input name="startDate" type="date" required defaultValue={new Date(editingEvent.startDate).toISOString().split('T')[0]} className="w-full border rounded-xl p-3 text-slate-900" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Selesai (Deadline)</label>
                                    <input name="endDate" type="date" required defaultValue={new Date(editingEvent.endDate).toISOString().split('T')[0]} className="w-full border rounded-xl p-3 text-slate-900" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" name="isActive" id="editActive" className="w-5 h-5" defaultChecked={editingEvent.isActive} />
                                <label htmlFor="editActive" className="font-bold text-slate-700">Set sebagai Event Aktif</label>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setEditingEvent(null)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Destination Modal */}
            {editingDestination && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
                        <h3 className="text-xl font-bold mb-4 text-slate-900">Edit Tujuan</h3>
                        <form action={handleUpdateDestination} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Tujuan</label>
                                <input name="name" required defaultValue={editingDestination.dest.name} className="w-full border rounded-xl p-3 text-slate-900" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Kuota Kursi</label>
                                <input name="quota" type="number" required min="1" defaultValue={editingDestination.dest.quota} className="w-full border rounded-xl p-3 text-slate-900" />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setEditingDestination(null)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={async () => {
                    if (confirmAction?.type === 'toggleEvent') await handleToggleEvent();
                    if (confirmAction?.type === 'deleteEvent') await handleDeleteEvent();
                    if (confirmAction?.type === 'deleteDestination') await handleDeleteDestination();
                }}
                title={
                    confirmAction?.type === 'toggleEvent' ? (confirmAction.current ? 'Nonaktifkan Event?' : 'Aktifkan Event?') :
                        confirmAction?.type === 'deleteEvent' ? 'Hapus Event?' :
                            'Hapus Tujuan?'
                }
                description={
                    confirmAction?.type === 'toggleEvent' ? (confirmAction.current ? 'Menonaktifkan event akan menutup pendaftaran untuk semua tujuan di dalamnya.' : 'Mengaktifkan event ini akan mematikan event aktif lainnya.') :
                        confirmAction?.type === 'deleteEvent' ? 'Semua tujuan dan kuota dalam event ini akan dihapus secara permanen.' :
                            'Tujuan ini akan dihapus secara permanen dari daftar kuota.'
                }
                variant={confirmAction?.type === 'toggleEvent' && !confirmAction.current ? 'warning' : 'danger'}
                confirmText={
                    confirmAction?.type === 'toggleEvent' ? (confirmAction.current ? 'Nonaktifkan' : 'Aktifkan') :
                        'Hapus Sekarang'
                }
            />
        </div>
    );
}
