'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Edit, Trash2, Plus } from 'lucide-react';
import { getLocations, createLocation, updateLocation, deleteLocation } from '@/actions/route';
import { getEventsAdmin } from '@/actions/quota';
import ConfirmModal from './ConfirmModal';
import EventSelector from './EventSelector';

export default function LocationManager() {
    const [events, setEvents] = useState<any[]>([]);
    const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
    const [locations, setLocations] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Modals
    const [showModal, setShowModal] = useState(false);
    const [editingLocation, setEditingLocation] = useState<any>(null);
    const [confirmAction, setConfirmAction] = useState<{ type: string; id: number } | null>(null);

    const loadData = async () => {
        setIsLoading(true);
        const [eventsData, locsData] = await Promise.all([
            getEventsAdmin(),
            getLocations()
        ]);
        setEvents(eventsData);
        setLocations(locsData);

        // Auto-select active event
        if (!selectedEventId) {
            const active = eventsData.find((e: any) => e.isActive);
            if (active) setSelectedEventId(active.id);
            else if (eventsData.length > 0) setSelectedEventId(eventsData[0].id);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSave = async (formData: FormData) => {
        const name = formData.get('name') as string;
        // City and Code hidden as per request
        const city = '';
        const code = '';

        if (editingLocation) {
            await updateLocation(editingLocation.id, { name, code, city });
            setEditingLocation(null);
        } else {
            if (!selectedEventId) return;
            await createLocation({ name, code, city, eventId: selectedEventId });
            setShowModal(false);
        }

        // Reload locations
        const locs = await getLocations();
        setLocations(locs);
    };

    const handleDelete = async () => {
        if (!confirmAction) return;
        await deleteLocation(confirmAction.id);
        setConfirmAction(null);
        const locs = await getLocations();
        setLocations(locs);
    };

    const filteredLocations = selectedEventId
        ? locations.filter(l => l.eventId === selectedEventId)
        : [];

    return (
        <div className="space-y-6">
            <EventSelector
                events={events}
                selectedId={selectedEventId}
                onSelect={setSelectedEventId}
            />

            {selectedEventId && (
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h4 className="font-black text-slate-900 flex items-center gap-2 text-lg">
                            <MapPin size={20} className="text-blue-600" /> Daftar Lokasi / Titik Keberangkatan & Tujuan
                        </h4>
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/10 transition-all flex items-center gap-2 text-sm"
                        >
                            <Plus size={16} />
                            Tambah Lokasi
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-6 py-4 font-black text-slate-400 uppercase tracking-widest text-xs">Nama Lokasi</th>
                                    <th className="px-6 py-4 text-right font-black text-slate-400 uppercase tracking-widest text-xs">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredLocations.map(loc => (
                                    <tr key={loc.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-slate-700">{loc.name}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => setEditingLocation(loc)}
                                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit Lokasi"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => setConfirmAction({ type: 'deleteLocation', id: loc.id })}
                                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Hapus Lokasi"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredLocations.length === 0 && (
                                    <tr>
                                        <td colSpan={2} className="p-8 text-center text-slate-400 italic">
                                            Belum ada lokasi untuk event ini. Silakan tambahkan lokasi baru.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal */}
            {(showModal || editingLocation) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                        <h3 className="text-xl font-bold mb-6 text-slate-900">{editingLocation ? 'Edit Lokasi' : 'Tambah Lokasi Baru'}</h3>
                        <form action={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Lokasi</label>
                                <input
                                    name="name"
                                    required
                                    placeholder="Contoh: Kabupaten Banggai"
                                    defaultValue={editingLocation?.name}
                                    className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300 font-bold"
                                />
                            </div>

                            {/* Hidden fields */}
                            <input type="hidden" name="city" value="" />
                            <input type="hidden" name="code" value="" />

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => { setShowModal(false); setEditingLocation(null); }} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                                <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all active:scale-95">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={handleDelete}
                title="Hapus Lokasi?"
                description="Hati-hati! Menghapus lokasi ini juga akan menghapus semua rute yang terhubung dengan lokasi ini."
                variant="danger"
                confirmText="Hapus Permanen"
            />
        </div>
    );
}
