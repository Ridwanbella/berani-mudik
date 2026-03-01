'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
    ArrowRight, Edit, Trash2, Check, ChevronDown, Plus, MapPin,
    Bus, Ship, Search, Filter, Users, Zap,
    AlertCircle, CheckCircle, RefreshCw, X, Route, Navigation, Calendar
} from "lucide-react";
import { getEventsAdmin } from '@/actions/quota';
import { getLocations, getRoutes, upsertRoute, deleteRoute, getTransportGroups, toggleRouteStatus } from '@/actions/route';
import { getBuses } from '@/actions/bus';
import ConfirmationModal from './ConfirmationModal';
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
    const [showRouteModal, setShowRouteModal] = useState(false);
    const [editingRoute, setEditingRoute] = useState<any>(null);
    const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [actionConfirmation, setActionConfirmation] = useState<{
        type: 'delete' | 'toggle';
        id: number;
        isActive?: boolean; // For toggle
        title: string;
        description: string;
        variant: 'danger' | 'warning' | 'info';
    } | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');
    const [activeTab, setActiveTab] = useState<'routes' | 'triplines'>('routes');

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

        if (!selectedEventId) {
            const active = eventsData.find((e: any) => e.isActive);
            if (active) setSelectedEventId(active.id);
            else if (eventsData.length > 0) setSelectedEventId(eventsData[0].id);
        }
        setIsLoading(false);
    };

    useEffect(() => { loadData(); }, []);

    useEffect(() => {
        if (!selectedEventId) return;
        const fetchDetails = async () => {
            const locs = await getLocations();
            setLocations(locs.filter((l: any) => l.eventId === selectedEventId));
            const rts = await getRoutes(selectedEventId);
            setRoutes(rts);
        };
        fetchDetails();
    }, [selectedEventId]);

    useEffect(() => {
        if (editingRoute) setSelectedGroupId(editingRoute.transportGroupId);
        else setSelectedGroupId(null);
    }, [editingRoute, showRouteModal]);

    const handleSaveRoute = async (formData: FormData) => {
        if (!selectedEventId || isSaving) return;
        setIsSaving(true);
        try {
            const originId = Number(formData.get('originId'));
            const destinationId = Number(formData.get('destinationId'));
            const transportGroupId = Number(formData.get('transportGroupId'));
            const busIdStr = formData.get('busId');
            const busId = busIdStr ? Number(busIdStr) : null;
            const busIds = formData.getAll('busIds').map(id => Number(id));
            // Combine separate date + time inputs into a single Date
            const dateStr = formData.get('departureDate') as string;
            const timeStr = formData.get('departureTime') as string;
            const departureDate = (dateStr && timeStr) ? new Date(`${dateStr}T${timeStr}`) : dateStr ? new Date(dateStr) : null;
            const departurePoint = (formData.get('departurePoint') as string)?.trim() || null;

            const data = {
                originId, destinationId, transportGroupId,
                capacityTotal: 0, price: 0, duration: 0,
                departureDate, departurePoint, isActive: true,
                eventId: selectedEventId,
                busId: busId || undefined,
                busIds: busIds.length > 0 ? busIds : undefined
            };

            let result;
            if (editingRoute) {
                result = await upsertRoute({ ...data, id: editingRoute.id });
                setEditingRoute(null);
            } else {
                result = await upsertRoute(data);
            }
            if (result && !result.success) {
                alert(result.message || "Gagal menyimpan rute");
            }
            setShowRouteModal(false);
            const rts = await getRoutes(selectedEventId);
            setRoutes(rts);
        } catch (e) {
            console.error(e);
            alert("Gagal menyimpan rute: " + (e instanceof Error ? e.message : String(e)));
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteRoute = async (id: number) => {
        if (!selectedEventId) return;
        await deleteRoute(id);
        const rts = await getRoutes(selectedEventId);
        setRoutes(rts);
    };

    const handleToggleRoute = async (id: number, isActive: boolean) => {
        if (!selectedEventId) return;
        await toggleRouteStatus(id, isActive);
        const rts = await getRoutes(selectedEventId);
        setRoutes(rts);
    };

    const assignedBusIds = new Set(routes.map((r: any) => r.busId).filter(Boolean));
    const availableBuses = buses
        .filter((b: any) => b.transportGroupId === selectedGroupId)
        .filter((b: any) => !assignedBusIds.has(b.id) || b.id === editingRoute?.busId);

    const origins = useMemo(() => locations.filter((l: any) => l.region === 'ORIGIN'), [locations]);
    const destinations = useMemo(() => locations.filter((l: any) => l.region !== 'ORIGIN'), [locations]);

    const filteredRoutes = useMemo(() => {
        return routes.filter(r => {
            const matchSearch = !searchTerm ||
                r.origin?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.destination?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.transportGroup?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.bus?.nopol?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.departurePoint?.toLowerCase().includes(searchTerm.toLowerCase());
            const matchType = typeFilter === 'ALL' || r.transportGroup?.type === typeFilter;
            return matchSearch && matchType;
        });
    }, [routes, searchTerm, typeFilter]);

    const stats = useMemo(() => {
        const totalCapacity = routes.reduce((s, r) => s + (r.capacityTotal || 0), 0);
        const totalUsed = routes.reduce((s, r) => s + (r.capacityUsed || 0), 0);
        const busRoutes = routes.filter(r => r.transportGroup?.type === 'BUS').length;
        const shipRoutes = routes.filter(r => r.transportGroup?.type === 'SHIP').length;
        return { totalCapacity, totalUsed, busRoutes, shipRoutes };
    }, [routes]);

    const selectedEvent = events.find(e => e.id === selectedEventId);

    return (
        <div className="space-y-6">
            {/* Standard EventSelector — same as Lokasi page */}
            <EventSelector
                events={events}
                selectedId={selectedEventId}
                onSelect={setSelectedEventId}
            />

            {selectedEventId && (
                <>
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-blue-50 rounded-xl"><Route size={18} className="text-blue-600" /></div>
                                <div>
                                    <div className="text-2xl font-black text-slate-900">{routes.length}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Rute</div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-indigo-50 rounded-xl"><Bus size={18} className="text-indigo-600" /></div>
                                <div>
                                    <div className="text-2xl font-black text-slate-900">{stats.busRoutes}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rute Bus</div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-cyan-50 rounded-xl"><Ship size={18} className="text-cyan-600" /></div>
                                <div>
                                    <div className="text-2xl font-black text-slate-900">{stats.shipRoutes}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rute Kapal</div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-green-50 rounded-xl"><Users size={18} className="text-green-600" /></div>
                                <div>
                                    <div className="text-2xl font-black text-slate-900">
                                        {stats.totalUsed}<span className="text-sm text-slate-400 font-bold">/{stats.totalCapacity}</span>
                                    </div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Terisi</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
                        <button
                            onClick={() => setActiveTab('routes')}
                            className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'routes' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Rute Perjalanan
                        </button>
                        <button
                            onClick={() => setActiveTab('triplines')}
                            className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'triplines' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Koridor / Trip Line
                        </button>
                    </div>

                    {activeTab === 'routes' && (
                        <div className="space-y-4">
                            {/* Toolbar */}
                            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                                <div className="flex flex-wrap gap-2 flex-1">
                                    <div className="relative flex-1 min-w-[200px]">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                        <input
                                            type="text"
                                            placeholder="Cari rute, armada, plat, terminal..."
                                            value={searchTerm}
                                            onChange={e => setSearchTerm(e.target.value)}
                                            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                        <select
                                            value={typeFilter}
                                            onChange={e => setTypeFilter(e.target.value)}
                                            className="pl-9 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none appearance-none cursor-pointer font-bold text-slate-700"
                                        >
                                            <option value="ALL">Semua Tipe</option>
                                            <option value="BUS">Bus Darat</option>
                                            <option value="SHIP">Kapal Laut</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={loadData} className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors border border-slate-200 bg-white" title="Refresh">
                                        <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                                    </button>
                                    <button
                                        onClick={() => { setEditingRoute(null); setShowRouteModal(true); }}
                                        className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 text-sm whitespace-nowrap"
                                    >
                                        <Plus size={18} /> Tambah Rute
                                    </button>
                                </div>
                            </div>

                            {/* Loading */}
                            {isLoading ? (
                                <div className="flex items-center justify-center py-16 text-slate-400">
                                    <RefreshCw size={24} className="animate-spin mr-2" /> Memuat data...
                                </div>
                            ) : filteredRoutes.length === 0 ? (
                                <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                                    <Route size={40} className="mx-auto text-slate-300 mb-3" />
                                    <p className="font-bold text-slate-500">
                                        {searchTerm || typeFilter !== 'ALL' ? 'Tidak ada rute yang sesuai filter.' : 'Belum ada rute. Tambahkan rute baru.'}
                                    </p>
                                    {!searchTerm && typeFilter === 'ALL' && (
                                        <button
                                            onClick={() => { setEditingRoute(null); setShowRouteModal(true); }}
                                            className="mt-4 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all text-sm inline-flex items-center gap-2"
                                        >
                                            <Plus size={16} /> Tambah Rute Pertama
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <>
                                    {/* Desktop Table */}
                                    <div className="hidden md:block bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left text-sm">
                                                <thead className="bg-slate-50/80 border-b border-slate-100">
                                                    <tr>
                                                        <th className="px-5 py-3.5 font-black text-slate-400 uppercase tracking-widest text-[10px]">Asal → Tujuan</th>
                                                        <th className="px-5 py-3.5 font-black text-slate-400 uppercase tracking-widest text-[10px]">Titik Keberangkatan</th>
                                                        <th className="px-5 py-3.5 font-black text-slate-400 uppercase tracking-widest text-[10px]">Armada / Unit</th>
                                                        <th className="px-5 py-3.5 font-black text-slate-400 uppercase tracking-widest text-[10px]">Tgl & Waktu</th>
                                                        <th className="px-5 py-3.5 text-center font-black text-slate-400 uppercase tracking-widest text-[10px]">Kapasitas</th>
                                                        <th className="px-5 py-3.5 text-center font-black text-slate-400 uppercase tracking-widest text-[10px]">Status</th>
                                                        <th className="px-5 py-3.5 text-right font-black text-slate-400 uppercase tracking-widest text-[10px]">Aksi</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-50">
                                                    {filteredRoutes.map(route => {
                                                        const isShip = route.transportGroup?.type === 'SHIP';
                                                        const fillPct = route.capacityTotal > 0 ? Math.min((route.capacityUsed / route.capacityTotal) * 100, 100) : 0;
                                                        const isFull = fillPct >= 100;
                                                        return (
                                                            <tr key={route.id} className="hover:bg-slate-50/50 transition-colors group">
                                                                <td className="px-5 py-4">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="flex flex-col">
                                                                            <span className="text-[10px] text-slate-400 font-bold uppercase">Dari</span>
                                                                            <span className="font-black text-slate-700 text-sm">{route.origin?.name}</span>
                                                                        </div>
                                                                        <ArrowRight size={14} className="text-blue-400 shrink-0" />
                                                                        <div className="flex flex-col">
                                                                            <span className="text-[10px] text-slate-400 font-bold uppercase">Ke</span>
                                                                            <span className="font-black text-slate-900 text-sm">{route.destination?.name}</span>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-5 py-4">
                                                                    {route.departurePoint ? (
                                                                        <div className="flex items-center gap-1.5">
                                                                            <Navigation size={13} className="text-green-500 shrink-0" />
                                                                            <span className="text-sm font-bold text-slate-700">{route.departurePoint}</span>
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-xs text-slate-300 italic">—</span>
                                                                    )}
                                                                </td>
                                                                <td className="px-5 py-4">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className={`p-1.5 rounded-lg ${isShip ? 'bg-cyan-50' : 'bg-blue-50'}`}>
                                                                            {isShip ? <Ship size={13} className="text-cyan-600" /> : <Bus size={13} className="text-blue-600" />}
                                                                        </div>
                                                                        <div>
                                                                            <div className="font-bold text-slate-800 text-sm">{route.transportGroup?.name}</div>
                                                                            {route.bus ? (
                                                                                <div className="text-[11px] text-blue-600 font-bold font-mono">{route.bus.nopol}</div>
                                                                            ) : (
                                                                                <div className="text-[11px] text-slate-400 italic">Belum ada unit</div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-5 py-4">
                                                                    {route.departureDate ? (
                                                                        <div className="flex flex-col">
                                                                            <span className="text-sm font-bold text-slate-700">
                                                                                {new Date(route.departureDate).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                                                                            </span>
                                                                            <span className="text-xs text-slate-400 font-medium">
                                                                                🕐 {new Date(route.departureDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
                                                                            </span>
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-slate-300 text-xs italic">Belum diatur</span>
                                                                    )}
                                                                </td>
                                                                <td className="px-5 py-4 text-center">
                                                                    <div className="flex flex-col items-center gap-1 min-w-[80px]">
                                                                        <span className="text-sm font-bold text-slate-700">
                                                                            {route.capacityUsed} <span className="text-slate-400 font-normal">/</span> {route.capacityTotal}
                                                                        </span>
                                                                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                                            <div
                                                                                className={`h-full rounded-full transition-all ${isFull ? 'bg-red-500' : fillPct > 70 ? 'bg-amber-500' : 'bg-green-500'}`}
                                                                                style={{ width: `${fillPct}%` }}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-5 py-4 text-center">
                                                                    <button
                                                                        onClick={() => setActionConfirmation({
                                                                            type: 'toggle',
                                                                            id: route.id,
                                                                            isActive: !route.isActive,
                                                                            title: route.isActive ? 'Nonaktifkan Rute?' : 'Aktifkan Rute?',
                                                                            description: route.isActive
                                                                                ? 'Rute ini tidak akan muncul di form pendaftaran, namun data yang sudah ada tetap aman.'
                                                                                : 'Rute ini akan kembali muncul di form pendaftaran dan dapat dipilih oleh pemudik.',
                                                                            variant: route.isActive ? 'warning' : 'info'
                                                                        })}
                                                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${route.isActive ? 'bg-green-500' : 'bg-slate-200'}`}
                                                                    >
                                                                        <span
                                                                            className={`${route.isActive ? 'translate-x-6' : 'translate-x-1'
                                                                                } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                                                                        />
                                                                    </button>
                                                                    <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase">
                                                                        {route.isActive ? 'Aktif' : 'Nonaktif'}
                                                                    </div>
                                                                </td>
                                                                <td className="px-5 py-4 text-right">
                                                                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                        <button
                                                                            onClick={() => { setEditingRoute(route); setShowRouteModal(true); }}
                                                                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                                        >
                                                                            <Edit size={15} />
                                                                        </button>
                                                                        <button
                                                                            onClick={() => setActionConfirmation({
                                                                                type: 'delete',
                                                                                id: route.id,
                                                                                title: 'Hapus Rute?',
                                                                                description: 'Tindakan ini tidak dapat dibatalkan. Semua data rute termasuk pendaftar yang terhubung akan terpengaruh.',
                                                                                variant: 'danger'
                                                                            })}
                                                                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                                        >
                                                                            <Trash2 size={15} />
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Mobile Cards */}
                                    <div className="md:hidden space-y-3">
                                        {filteredRoutes.map(route => {
                                            const isShip = route.transportGroup?.type === 'SHIP';
                                            const fillPct = route.capacityTotal > 0 ? Math.min((route.capacityUsed / route.capacityTotal) * 100, 100) : 0;
                                            const isFull = fillPct >= 100;
                                            return (
                                                <div key={route.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <div className="flex items-center gap-2 flex-1 min-w-0">
                                                            <MapPin size={14} className="text-slate-400 shrink-0" />
                                                            <span className="font-bold text-slate-700 text-sm truncate">{route.origin?.name}</span>
                                                            <ArrowRight size={14} className="text-blue-400 shrink-0" />
                                                            <span className="font-black text-slate-900 text-sm truncate">{route.destination?.name}</span>
                                                        </div>
                                                        <div className="ml-2 shrink-0 flex flex-col items-end gap-1">
                                                            <button
                                                                onClick={() => setActionConfirmation({
                                                                    type: 'toggle',
                                                                    id: route.id,
                                                                    isActive: !route.isActive,
                                                                    title: route.isActive ? 'Nonaktifkan Rute?' : 'Aktifkan Rute?',
                                                                    description: route.isActive
                                                                        ? 'Rute ini tidak akan muncul di form pendaftaran, namun data yang sudah ada tetap aman.'
                                                                        : 'Rute ini akan kembali muncul di form pendaftaran dan dapat dipilih oleh pemudik.',
                                                                    variant: route.isActive ? 'warning' : 'info'
                                                                })}
                                                                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${route.isActive ? 'bg-green-500' : 'bg-slate-200'}`}
                                                            >
                                                                <span
                                                                    className={`${route.isActive ? 'translate-x-5' : 'translate-x-1'
                                                                        } inline-block h-3 w-3 transform rounded-full bg-white transition-transform`}
                                                                />
                                                            </button>
                                                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                                                {route.isActive ? 'Aktif' : 'Nonaktif'}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Departure Point */}
                                                    {route.departurePoint && (
                                                        <div className="flex items-center gap-1.5 mb-2 bg-green-50 rounded-lg px-3 py-1.5">
                                                            <Navigation size={12} className="text-green-600 shrink-0" />
                                                            <span className="text-xs font-bold text-green-700">{route.departurePoint}</span>
                                                        </div>
                                                    )}

                                                    <div className="grid grid-cols-2 gap-2 mb-3">
                                                        <div className="bg-slate-50 rounded-xl p-2.5">
                                                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Armada</div>
                                                            <div className="flex items-center gap-1.5">
                                                                {isShip ? <Ship size={12} className="text-cyan-600" /> : <Bus size={12} className="text-blue-600" />}
                                                                <span className="text-xs font-bold text-slate-700 truncate">{route.transportGroup?.name}</span>
                                                            </div>
                                                            {route.bus && <div className="text-[10px] text-blue-600 font-bold font-mono mt-0.5">{route.bus.nopol}</div>}
                                                        </div>
                                                        <div className="bg-slate-50 rounded-xl p-2.5">
                                                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Berangkat</div>
                                                            {route.departureDate ? (
                                                                <div>
                                                                    <div className="text-xs font-bold text-slate-700">
                                                                        {new Date(route.departureDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                                    </div>
                                                                    <div className="text-[10px] text-slate-500 font-medium">
                                                                        🕐 {new Date(route.departureDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <span className="text-xs text-slate-400 italic">-</span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-3">
                                                        <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
                                                            <span>Kapasitas</span>
                                                            <span>{route.capacityUsed}/{route.capacityTotal} kursi</span>
                                                        </div>
                                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                                            <div
                                                                className={`h-full rounded-full ${isFull ? 'bg-red-500' : fillPct > 70 ? 'bg-amber-500' : 'bg-green-500'}`}
                                                                style={{ width: `${fillPct}%` }}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => { setEditingRoute(route); setShowRouteModal(true); }}
                                                            className="flex-1 py-2 text-sm font-bold text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-1.5"
                                                        >
                                                            <Edit size={14} /> Edit
                                                        </button>
                                                        <button
                                                            onClick={() => setActionConfirmation({
                                                                type: 'delete',
                                                                id: route.id,
                                                                title: 'Hapus Rute?',
                                                                description: 'Tindakan ini tidak dapat dibatalkan. Semua data rute termasuk pendaftar yang terhubung akan terpengaruh.',
                                                                variant: 'danger'
                                                            })}
                                                            className="flex-1 py-2 text-sm font-bold text-red-500 bg-red-50 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-1.5"
                                                        >
                                                            <Trash2 size={14} /> Hapus
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {activeTab === 'triplines' && (
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                            <TripLineManager eventId={selectedEventId} locations={locations} />
                        </div>
                    )}
                </>
            )}

            {/* Route Modal */}
            {(showRouteModal || editingRoute) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl w-full max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl">
                        {/* Modal Header */}
                        <div className={`p-6 pb-4 border-b border-slate-100 ${editingRoute ? 'bg-amber-50' : 'bg-blue-50'}`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-black text-slate-900">
                                        {editingRoute ? '✏️ Edit Rute' : '➕ Tambah Rute Baru'}
                                    </h3>
                                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                                        {selectedEvent?.name}
                                    </p>
                                </div>
                                <button
                                    onClick={() => { setShowRouteModal(false); setEditingRoute(null); }}
                                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-xl transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <form action={handleSaveRoute} className="p-6 space-y-5">
                            {/* Origin */}
                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                                    <MapPin size={12} className="text-green-500" /> Kota / Wilayah Asal
                                </label>
                                <div className="relative">
                                    <select
                                        name="originId"
                                        required
                                        defaultValue={editingRoute?.originId || ''}
                                        className="w-full border border-slate-200 rounded-xl p-3.5 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all appearance-none text-sm"
                                    >
                                        <option value="">-- Pilih Kota Asal --</option>
                                        {origins.map((l: any) => (
                                            <option key={l.id} value={l.id}>{l.name}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                                </div>
                                {origins.length === 0 && (
                                    <p className="text-[11px] text-amber-600 font-bold mt-1.5 flex items-center gap-1">
                                        <AlertCircle size={11} /> Belum ada lokasi asal. Tambahkan di halaman Lokasi.
                                    </p>
                                )}
                            </div>

                            {/* Destination */}
                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                                    <MapPin size={12} className="text-red-500" /> Kota / Wilayah Tujuan
                                </label>
                                <div className="relative">
                                    <select
                                        name="destinationId"
                                        required
                                        defaultValue={editingRoute?.destinationId || ''}
                                        className="w-full border border-slate-200 rounded-xl p-3.5 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all appearance-none text-sm"
                                    >
                                        <option value="">-- Pilih Kota Tujuan --</option>
                                        {destinations.map((l: any) => (
                                            <option key={l.id} value={l.id}>{l.name}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                                </div>
                                {destinations.length === 0 && (
                                    <p className="text-[11px] text-amber-600 font-bold mt-1.5 flex items-center gap-1">
                                        <AlertCircle size={11} /> Belum ada lokasi tujuan. Tambahkan di halaman Lokasi.
                                    </p>
                                )}
                            </div>

                            {/* Departure Point */}
                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                                    <Navigation size={12} className="text-green-600" /> Titik Keberangkatan
                                    <span className="text-slate-300 font-normal normal-case tracking-normal">(Terminal / Pelabuhan)</span>
                                </label>
                                <input
                                    name="departurePoint"
                                    type="text"
                                    defaultValue={editingRoute?.departurePoint || ''}
                                    placeholder="Contoh: Terminal Mamboro, Pelabuhan Pantoloan"
                                    className="w-full border border-slate-200 rounded-xl p-3.5 text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm placeholder:font-normal placeholder:text-slate-400"
                                />
                                <p className="text-[10px] text-slate-400 mt-1.5 font-medium">
                                    Isi nama terminal, pelabuhan, atau titik kumpul keberangkatan.
                                </p>
                            </div>

                            {/* Departure Date & Time — split into two clean inputs */}
                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                                    <Calendar size={12} className="text-blue-500" /> Tanggal & Waktu Keberangkatan
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="relative">
                                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xs font-bold">📅</span>
                                        <input
                                            name="departureDate"
                                            type="date"
                                            required
                                            defaultValue={editingRoute?.departureDate ? new Date(editingRoute.departureDate).toISOString().slice(0, 10) : ''}
                                            className="w-full border border-slate-200 rounded-xl pl-9 pr-3.5 py-3.5 text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm bg-white cursor-pointer"
                                        />
                                    </div>
                                    <div className="relative">
                                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xs font-bold">🕐</span>
                                        <input
                                            name="departureTime"
                                            type="time"
                                            required
                                            defaultValue={editingRoute?.departureDate ? new Date(editingRoute.departureDate).toISOString().slice(11, 16) : ''}
                                            className="w-full border border-slate-200 rounded-xl pl-9 pr-3.5 py-3.5 text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm bg-white cursor-pointer"
                                        />
                                    </div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1.5 font-medium">
                                    Pilih tanggal dan jam keberangkatan. Klik kolom untuk membuka picker.
                                </p>
                            </div>

                            {/* Transport Group */}
                            <div>
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                                    <Bus size={12} className="text-blue-500" /> Grup Armada
                                </label>
                                <div className="relative">
                                    <select
                                        name="transportGroupId"
                                        required
                                        value={selectedGroupId || ''}
                                        onChange={e => setSelectedGroupId(Number(e.target.value))}
                                        className="w-full border border-slate-200 rounded-xl p-3.5 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all appearance-none text-sm"
                                    >
                                        <option value="">-- Pilih Grup Armada --</option>
                                        {transportGroups.map(g => (
                                            <option key={g.id} value={g.id}>
                                                {g.type === 'SHIP' ? '🚢' : '🚌'} {g.name} ({g.buses?.length || 0} unit)
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                                </div>
                                {transportGroups.length === 0 && (
                                    <p className="text-[11px] text-amber-600 font-bold mt-1.5 flex items-center gap-1">
                                        <AlertCircle size={11} /> Belum ada armada. Tambahkan di halaman Armada.
                                    </p>
                                )}
                            </div>

                            {/* Bus Selection */}
                            {selectedGroupId && (
                                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
                                    <label className="text-xs font-black text-blue-600 mb-3 flex items-center gap-1.5 uppercase tracking-widest">
                                        <Zap size={12} /> Pilih Unit {editingRoute ? '(Opsional)' : '(Bisa Pilih Banyak)'}
                                    </label>

                                    {availableBuses.length === 0 ? (
                                        <div className="text-center py-4 text-xs text-slate-400 font-bold">
                                            Tidak ada unit tersedia di grup ini.
                                            <br /><span className="font-normal">Tambahkan unit di halaman Armada.</span>
                                        </div>
                                    ) : editingRoute ? (
                                        <div className="relative">
                                            <select
                                                name="busId"
                                                defaultValue={editingRoute?.busId || ''}
                                                className="w-full border border-slate-200 rounded-xl p-3 bg-white text-sm font-bold text-slate-700 appearance-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
                                            >
                                                <option value="">-- Tidak ada / Lepas Unit --</option>
                                                {availableBuses.map(b => (
                                                    <option key={b.id} value={b.id}>{b.nopol} — {b.seats} kursi</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                        </div>
                                    ) : (
                                        <MultiSelectBus buses={availableBuses} name="busIds" />
                                    )}
                                </div>
                            )}

                            {/* Info Box */}
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-700">
                                <p className="font-black mb-1.5 flex items-center gap-1.5"><Zap size={12} /> Informasi Otomatis:</p>
                                <ul className="space-y-1 font-medium opacity-80 list-disc pl-4">
                                    <li>Kapasitas mengikuti jumlah kursi unit yang dipilih</li>
                                    <li>Tiket gratis (Rp 0)</li>
                                    <li>Rute langsung aktif setelah disimpan</li>
                                </ul>
                                <input type="hidden" name="price" value="0" />
                                <input type="hidden" name="duration" value="0" />
                                <input type="hidden" name="isActive" value="true" />
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => { setShowRouteModal(false); setEditingRoute(null); }}
                                    className="flex-1 py-3.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className={`flex-1 py-3.5 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${isSaving ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20'
                                        }`}
                                >
                                    {isSaving ? <><RefreshCw size={16} className="animate-spin" /> Menyimpan...</> : <><Check size={16} /> Simpan Rute</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmationModal
                isOpen={!!actionConfirmation}
                onClose={() => setActionConfirmation(null)}
                onConfirm={async () => {
                    if (actionConfirmation?.type === 'delete') {
                        await handleDeleteRoute(actionConfirmation.id);
                    } else if (actionConfirmation?.type === 'toggle' && actionConfirmation.isActive !== undefined) {
                        await handleToggleRoute(actionConfirmation.id, actionConfirmation.isActive);
                    }
                    setActionConfirmation(null);
                }}
                title={actionConfirmation?.title || ''}
                description={actionConfirmation?.description || ''}
                variant={actionConfirmation?.variant || 'info'}
                confirmLabel="Ya, Lanjutkan"
                cancelLabel="Batal"
            />
        </div>
    );
}

// --- MultiSelectBus Component ---
function MultiSelectBus({ buses, name }: { buses: Bus[]; name: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = React.useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const filteredBuses = buses.filter(b =>
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.nopol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleSelection = (id: number) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleAll = () => {
        setSelectedIds(selectedIds.length === filteredBuses.length ? [] : filteredBuses.map(b => b.id));
    };

    return (
        <div className="relative" ref={containerRef}>
            {selectedIds.map(id => (
                <input key={id} type="hidden" name="busIds" value={id} />
            ))}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full bg-white border rounded-xl p-3 text-left flex justify-between items-center text-sm outline-none transition-all ${isOpen ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'
                    }`}
            >
                <span className={selectedIds.length === 0 ? 'text-slate-400 font-bold' : 'text-blue-600 font-bold'}>
                    {selectedIds.length === 0
                        ? '-- Pilih Unit (Bisa Banyak) --'
                        : `✅ ${selectedIds.length} Unit Dipilih`
                    }
                </span>
                <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute z-30 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '260px' }}>
                    {/* Search */}
                    <div className="p-2.5 border-b bg-slate-50 flex items-center gap-2">
                        <Search size={13} className="text-slate-400 shrink-0" />
                        <input
                            type="text"
                            placeholder="Cari unit..."
                            autoFocus
                            className="flex-1 text-xs py-1 bg-transparent focus:outline-none font-bold text-slate-700 placeholder:font-normal placeholder:text-slate-400"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button type="button" onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-600">
                                <X size={13} />
                            </button>
                        )}
                    </div>

                    {/* List */}
                    <div className="overflow-y-auto flex-1 p-2 space-y-0.5">
                        {filteredBuses.length > 0 && (
                            <div
                                onClick={toggleAll}
                                className="flex items-center gap-2 p-2 hover:bg-blue-50 rounded-lg cursor-pointer border-b border-slate-100 mb-1 group"
                            >
                                <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${selectedIds.length === filteredBuses.length && filteredBuses.length > 0
                                    ? 'bg-blue-600 border-blue-600'
                                    : 'border-slate-300 group-hover:border-blue-400'
                                    }`}>
                                    {selectedIds.length === filteredBuses.length && filteredBuses.length > 0 && <Check size={10} className="text-white" />}
                                </div>
                                <span className="text-xs font-bold text-blue-600">Pilih Semua ({filteredBuses.length})</span>
                            </div>
                        )}
                        {filteredBuses.map(bus => {
                            const isSelected = selectedIds.includes(bus.id);
                            return (
                                <div
                                    key={bus.id}
                                    onClick={() => toggleSelection(bus.id)}
                                    className={`flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-blue-50 hover:bg-blue-100' : 'hover:bg-slate-50'
                                        }`}
                                >
                                    <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0 ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                                        }`}>
                                        {isSelected && <Check size={10} className="text-white" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className={`text-xs font-bold truncate ${isSelected ? 'text-blue-900' : 'text-slate-700'
                                            }`}>{bus.nopol}</div>
                                        <div className="text-[10px] text-slate-400 font-medium">{bus.seats} kursi</div>
                                    </div>
                                    {isSelected && <CheckCircle size={14} className="text-blue-500 shrink-0" />}
                                </div>
                            );
                        })}
                        {filteredBuses.length === 0 && (
                            <div className="p-4 text-center text-xs text-slate-400 font-bold">Tidak ada unit ditemukan.</div>
                        )}
                    </div>

                    {/* Footer — close button */}
                    <div className="p-2.5 border-t bg-slate-50 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500 font-bold">
                            {selectedIds.length > 0 ? `${selectedIds.length} unit dipilih` : 'Belum ada yang dipilih'}
                        </span>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="px-4 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5"
                        >
                            <Check size={12} /> Selesai
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
