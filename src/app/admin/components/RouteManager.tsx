'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Edit, Trash2, Check, ChevronDown, Plus } from "lucide-react";
import { getEventsAdmin } from '@/actions/quota';
import { getLocations, getRoutes, upsertRoute, deleteRoute, getTransportGroups } from '@/actions/route';
import { getBuses } from '@/actions/bus';
import ConfirmModal from './ConfirmModal';
import TripLineManager from './TripLineManager';
import EventSelector from './EventSelector';

interface Bus {
    id: number;
    name: string;
    nopol: string;
    seats: number;
    transportGroupId: number;
}

export default function RouteManager() {
    const [events, setEvents] = useState<any[]>([]);
    const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
    const [locations, setLocations] = useState<any[]>([]);
    const [routes, setRoutes] = useState<any[]>([]);
    const [transportGroups, setTransportGroups] = useState<any[]>([]);
    const [buses, setBuses] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Modals
    const [showRouteModal, setShowRouteModal] = useState(false);

    // Editing states
    const [editingRoute, setEditingRoute] = useState<any>(null);

    // Form Helper State
    const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    const [confirmAction, setConfirmAction] = useState<{ type: string; id: number } | null>(null);

    // Load initial data
    const loadData = async () => {
        setIsLoading(true);
        const [eventsData, gps, busesData] = await Promise.all([
            getEventsAdmin(),
            getTransportGroups(),
            getBuses()
        ]);
        setEvents(eventsData);
        setTransportGroups(gps);
        setBuses(busesData);

        // Auto-select active event if none selected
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

    // Load locations and routes when event changes
    useEffect(() => {
        if (!selectedEventId) return;
        const fetchDetails = async () => {
            const locs = await getLocations();
            const eventLocations = locs.filter((l: any) => l.eventId === selectedEventId);
            setLocations(eventLocations);

            // Fetch routes scoped to this event
            const rts = await getRoutes(selectedEventId);
            setRoutes(rts);
        };
        fetchDetails();
    }, [selectedEventId]);

    // Handle initial state for Route Modal
    useEffect(() => {
        if (editingRoute) {
            setSelectedGroupId(editingRoute.transportGroupId);
        } else {
            setSelectedGroupId(null);
        }
    }, [editingRoute, showRouteModal]);

    // --- Route Handlers ---
    const handleSaveRoute = async (formData: FormData) => {
        if (!selectedEventId || isSaving) return;
        setIsSaving(true);
        try {
            const originId = Number(formData.get('originId'));
            const destinationId = Number(formData.get('destinationId'));
            const transportGroupId = Number(formData.get('transportGroupId'));

            // Single Bus (Edit Mode or Single Select)
            const busIdStr = formData.get('busId');
            const busId = busIdStr ? Number(busIdStr) : null;

            // Multi Bus (Create Mode)
            const busIds = formData.getAll('busIds').map(id => Number(id));

            const capacityTotal = Number(formData.get('capacityTotal'));
            const price = Number(formData.get('price')) || 0;
            const duration = Number(formData.get('duration')) || 0;
            const isActive = formData.get('isActive') === 'on' || formData.get('isActive') === 'true';

            const departureDateStr = formData.get('departureDate') as string;
            const departureDate = departureDateStr ? new Date(departureDateStr) : null;

            const data = {
                originId,
                destinationId,
                transportGroupId,
                capacityTotal,
                price,
                duration,
                departureDate,
                isActive: isActive ?? true,
                eventId: selectedEventId,
                busId: busId || undefined,
                busIds: busIds.length > 0 ? busIds : undefined // Pass array if multiple
            };

            if (editingRoute) {
                await upsertRoute({ ...data, id: editingRoute.id });
                setEditingRoute(null);
            } else {
                await upsertRoute(data);
                setShowRouteModal(false);
            }

            // Refresh routes
            const rts = await getRoutes(selectedEventId);
            setRoutes(rts);
        } catch (e) {
            console.error(e);
            alert("Gagal menyimpan rute");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteRoute = async () => {
        if (!confirmAction || !selectedEventId) return;
        await deleteRoute(confirmAction.id);
        setConfirmAction(null);
        const rts = await getRoutes(selectedEventId);
        setRoutes(rts);
    };

    // Filter buses based on selected group
    const assignedBusIds = new Set(routes.map((r: any) => r.busId).filter(Boolean));
    const availableBuses = buses
        .filter((b: any) => b.transportGroupId === selectedGroupId)
        .filter((b: any) => !assignedBusIds.has(b.id) || b.id === editingRoute?.busId);

    return (
        <div className="space-y-8">
            <EventSelector
                events={events}
                selectedId={selectedEventId}
                onSelect={setSelectedEventId}
            />

            {selectedEventId && (
                <div className="space-y-8">
                    {/* ROUTES COLUMN */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h4 className="font-black text-slate-900 flex items-center gap-2 text-lg">
                                <ArrowRight size={20} className="text-green-600" /> Rute Perjalanan ({routes.length})
                            </h4>
                            <button onClick={() => setShowRouteModal(true)} className="text-sm font-bold bg-green-50 text-green-600 px-4 py-2 rounded-xl hover:bg-green-100 transition-colors uppercase tracking-wider flex items-center gap-2 shadow-sm">
                                <Plus size={16} /> Tambah Rute
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-50/50">
                                        <tr>
                                            <th className="p-4 text-left font-black text-slate-400 uppercase tracking-widest text-xs">Asal</th>
                                            <th className="p-4 text-left font-black text-slate-400 uppercase tracking-widest text-xs">Tujuan</th>
                                            <th className="p-4 text-left font-black text-slate-400 uppercase tracking-widest text-xs">Waktu Berangkat</th>
                                            <th className="p-4 text-left font-black text-slate-400 uppercase tracking-widest text-xs">Armada</th>
                                            <th className="p-4 text-center font-black text-slate-400 uppercase tracking-widest text-xs">Kapasitas</th>
                                            <th className="p-4 text-right font-black text-slate-400 uppercase tracking-widest text-xs">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {routes.map(route => (
                                            <tr key={route.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="p-4 text-slate-600 font-bold">{route.origin.name}</td>
                                                <td className="p-4 font-bold text-slate-800">{route.destination.name}</td>
                                                <td className="p-4 text-slate-600 text-xs font-medium">
                                                    {route.departureDate ? new Date(route.departureDate).toLocaleString('id-ID', {
                                                        weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                                                    }) : '-'}
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex flex-col">
                                                        <span className="text-xs font-black text-slate-700 uppercase tracking-wide">{route.transportGroup?.name}</span>
                                                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium mt-0.5">
                                                            <span>{route.transportGroup?.type}</span>
                                                            {route.bus ? (
                                                                <span className="text-blue-600 font-bold">• {route.bus.name} ({route.bus.nopol})</span>
                                                            ) : (
                                                                <span className="italic opacity-60">• Any Bus</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-center">
                                                    <div className="flex flex-col items-center max-w-[80px] mx-auto">
                                                        <span className="text-xs font-bold text-slate-700 mb-1">
                                                            {route.capacityUsed} <span className="text-slate-400">/</span> {route.capacityTotal}
                                                        </span>
                                                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div
                                                                className={`h-full rounded-full ${route.capacityUsed >= route.capacityTotal ? 'bg-red-500' : 'bg-green-500'}`}
                                                                style={{ width: `${Math.min((route.capacityUsed / route.capacityTotal) * 100, 100)}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => { setEditingRoute(route); setShowRouteModal(true); }}
                                                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                            title="Edit Rute"
                                                        >
                                                            <Edit size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => setConfirmAction({ type: 'deleteRoute', id: route.id })}
                                                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                            title="Hapus Rute"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {routes.length === 0 && (
                                            <tr>
                                                <td colSpan={6} className="p-8 text-center text-slate-400 italic font-medium">
                                                    Belum ada rute. Tambahkan rute baru.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* TRIP LINES SECTION */}
                    <div className="pt-8 border-t border-slate-200 border-dashed">
                        <TripLineManager eventId={selectedEventId} locations={locations} />
                    </div>
                </div>
            )}

            {(showRouteModal || editingRoute) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="bg-white p-8 rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl relative">
                        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                        <h3 className="text-xl font-bold mb-6 text-slate-900">{editingRoute ? 'Edit Rute' : 'Tambah Rute Perjalanan'}</h3>
                        <form action={handleSaveRoute} className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Asal</label>
                                <div className="relative">
                                    <select name="originId" required defaultValue={editingRoute?.originId} className="w-full border-slate-200 border rounded-xl p-3 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all appearance-none">
                                        <option value="">Pilih Asal</option>
                                        {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16} />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Tujuan</label>
                                <div className="relative">
                                    <select name="destinationId" required defaultValue={editingRoute?.destinationId} className="w-full border-slate-200 border rounded-xl p-3 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all appearance-none">
                                        <option value="">Pilih Tujuan</option>
                                        {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16} />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Grup Transport</label>
                                <div className="relative">
                                    <select
                                        name="transportGroupId"
                                        required
                                        value={selectedGroupId || ''}
                                        onChange={(e) => setSelectedGroupId(Number(e.target.value))}
                                        className="w-full border-slate-200 border rounded-xl p-3 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all appearance-none"
                                    >
                                        <option value="">-- Pilih Grup Armada --</option>
                                        {transportGroups.map(g => <option key={g.id} value={g.id}>{g.name} ({g.type})</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16} />
                                </div>
                            </div>

                            {/* Bus Selection - Conditional */}
                            {selectedGroupId && (
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <label className="text-xs font-bold text-blue-600 mb-2 block uppercase tracking-wider">
                                        Pilih Armada {editingRoute ? '(Edit Bus)' : '(Bisa Banyak)'}
                                    </label>

                                    {!editingRoute ? (
                                        // CREATE MODE - Multi Select Combo Box
                                        <MultiSelectBus
                                            buses={availableBuses}
                                            name="busIds" // Using singular name to match backend expectation if it expects array
                                        />
                                    ) : (
                                        // EDIT MODE - Single Select
                                        <div className="relative">
                                            <select
                                                name="busId"
                                                defaultValue={editingRoute?.busId || ''}
                                                className="w-full border rounded-lg p-2.5 bg-white text-sm font-bold text-slate-700 appearance-none"
                                            >
                                                <option value="">-- Ganti Bus --</option>
                                                <option value="">(Lepas Bus)</option>
                                                {availableBuses.map(b => (
                                                    <option key={b.id} value={b.id}>{b.name} - {b.nopol} ({b.seats} Kursi)</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-3 top-3 text-slate-400 pointer-events-none" size={16} />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Departure Date */}
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Waktu Keberangkatan</label>
                                <input
                                    name="departureDate"
                                    type="datetime-local"
                                    required
                                    defaultValue={editingRoute?.departureDate ? new Date(editingRoute.departureDate).toISOString().slice(0, 16) : ''}
                                    className="w-full border-slate-200 border rounded-xl p-3 text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
                                />
                            </div>

                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-xs text-blue-800">
                                <p className="font-bold flex items-center gap-1 mb-1"><span className="text-lg">ℹ️</span> Catatan:</p>
                                <ul className="list-disc pl-4 space-y-1 font-medium opacity-80">
                                    <li>Kapasitas otomatis mengikuti kursi armada.</li>
                                    <li>Harga tiket gratis (Rp 0).</li>
                                    <li>Rute otomatis aktif.</li>
                                </ul>
                                <input type="hidden" name="price" value="0" />
                                <input type="hidden" name="duration" value="0" />
                                <input type="hidden" name="isActive" value="true" />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => { setShowRouteModal(false); setEditingRoute(null); }} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Batal</button>
                                <button disabled={isSaving} className={`flex-1 py-3 rounded-xl font-bold ${isSaving ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20'} text-white transition-all`}>
                                    {isSaving ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={async () => {
                    if (confirmAction?.type === 'deleteRoute') await handleDeleteRoute();
                }}
                title="Hapus Rute?"
                description="Tindakan ini tidak dapat dibatalkan. Data rute akan hilang permanen."
                variant="danger"
                confirmText="Ya, Hapus"
            />
        </div>
    );
}

// --- Helper Components ---

function MultiSelectBus({ buses, name }: { buses: Bus[]; name: string }) {
    // Force name="busIds" only used for iteration key or logical separation
    // but the inputs will have name="busIds"
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredBuses = buses.filter(b =>
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.nopol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleSelection = (id: number) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const toggleAll = () => {
        if (selectedIds.length === filteredBuses.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredBuses.map(b => b.id));
        }
    };

    return (
        <div className="relative">
            {/* Hidden Inputs for Form Submission */}
            {selectedIds.map(id => (
                <input key={id} type="hidden" name="busIds" value={id} />
            ))}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-left flex justify-between items-center text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
            >
                <span className={selectedIds.length === 0 ? 'text-slate-400 font-bold' : 'text-blue-600 font-bold'}>
                    {selectedIds.length === 0
                        ? '-- Pilih Bus (Bisa Banyak) --'
                        : `${selectedIds.length} Bus Dipilih`}
                </span>
                <ChevronDown size={16} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </button>

            {isOpen && (
                <div className="absolute z-10 mt-2 w-full bg-white border rounded-xl shadow-xl max-h-64 overflow-hidden flex flex-col">
                    <div className="p-3 border-b bg-slate-50">
                        <input
                            type="text"
                            placeholder="Cari bus..."
                            className="w-full text-xs p-2.5 border rounded-lg focus:outline-none focus:border-blue-500 font-bold placeholder:font-medium"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="overflow-y-auto flex-1 p-2 space-y-1">
                        {filteredBuses.length > 0 && (
                            <div
                                onClick={toggleAll}
                                className="flex items-center gap-2 p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer border-b border-slate-50 mb-1"
                            >
                                <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${selectedIds.length === filteredBuses.length ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-white'}`}>
                                    {selectedIds.length === filteredBuses.length && <Check size={12} className="text-white" />}
                                </div>
                                <span className="text-xs font-bold text-blue-600">Pilih Semua</span>
                            </div>
                        )}

                        {filteredBuses.map(bus => {
                            const isSelected = selectedIds.includes(bus.id);
                            return (
                                <div
                                    key={bus.id}
                                    onClick={() => toggleSelection(bus.id)}
                                    className={`flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}
                                >
                                    <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-white'}`}>
                                        {isSelected && <Check size={12} className="text-white" />}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}>{bus.name}</span>
                                        <span className="text-[10px] text-slate-500 font-medium">{bus.nopol} • {bus.seats} Kursi</span>
                                    </div>
                                </div>
                            );
                        })}

                        {filteredBuses.length === 0 && (
                            <div className="p-6 text-center text-xs text-slate-400 font-bold">
                                Tidak ada bus yang cocok.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
