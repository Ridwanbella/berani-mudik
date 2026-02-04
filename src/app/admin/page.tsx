'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getDashboardStats, getTrafficStats, getRegistrants, updateRegistrantStatus, deleteRegistrant, updateRegistrantDestination } from '@/actions/dashboard';
import { getEventsAdmin, createEvent, toggleEventStatus, addDestination, updateEvent, deleteEvent, updateDestination, deleteDestination } from '@/actions/quota';
import { getBuses, createBus, updateBus, deleteBus } from '@/actions/bus';
import {
    Bus,
    Users,
    User,
    MapPin,
    CheckCircle2,
    Clock,
    AlertCircle,
    LogOut,
    Search,
    Filter,
    Download,
    Bell,
    Settings,
    MoreVertical,
    ExternalLink,
    PieChart as PieChartIcon,
    LayoutDashboard,
    Check,
    X,
    Eye,
    Plus,
    Calendar,
    Trash2,
    Edit
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_REGISTRANTS, CHART_DATA } from '@/lib/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, Legend } from 'recharts';

function AdminDashboardContent() {
    const searchParams = useSearchParams();
    const initialTab = searchParams.get('tab') || 'Overview';
    const [activeTab, setActiveTab] = useState(initialTab);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterTujuan, setFilterTujuan] = useState('All');
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const [showTujuanDropdown, setShowTujuanDropdown] = useState(false);
    const [isExporting, setIsExporting] = useState(false);

    const router = useRouter();

    const handleLogout = () => {
        // In a real app, clear cookies/tokens here
        router.push('/');
    };

    // Handle tab change with URL sync
    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        // Reset filters when switching tabs
        if (tab === 'Verification') {
            setFilterStatus('Pending');
        } else if (tab === 'Registrant') {
            setFilterStatus('All');
        }
        router.push(`/admin?tab=${tab}`, { scroll: false });
    };

    const COLORS = ['#1e3a8a', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];

    const [realStats, setRealStats] = useState<any>(null);

    // Traffic Chart State
    const [trafficData, setTrafficData] = useState<any[]>([]);
    const [trafficFilter, setTrafficFilter] = useState({
        type: 'monthly' as 'yearly' | 'monthly' | 'daily',
        year: new Date().getFullYear(),
        month: new Date().getMonth()
    });

    // Registrants Tab State
    const [registrantsData, setRegistrantsData] = useState<any[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRegistrants, setTotalRegistrants] = useState(0);
    const [isLoadingRegistrants, setIsLoadingRegistrants] = useState(false);

    // Events & Quota State
    const [eventsData, setEventsData] = useState<any[]>([]);
    const [isLoadingEvents, setIsLoadingEvents] = useState(false);
    const [showEventModal, setShowEventModal] = useState(false);
    const [showDestinationModal, setShowDestinationModal] = useState<number | null>(null);
    const [editingEvent, setEditingEvent] = useState<any>(null);
    const [editingDestination, setEditingDestination] = useState<{ eventId: number; dest: any } | null>(null);

    // Bus Management State
    const [busesData, setBusesData] = useState<any[]>([]);
    const [isLoadingBuses, setIsLoadingBuses] = useState(false);
    const [selectedBusDest, setSelectedBusDest] = useState<number | null>(null); // Filter by destination ID
    const [showBusModal, setShowBusModal] = useState(false);
    const [editingBus, setEditingBus] = useState<any>(null); // If null, adding new. If set, editing.
    // Derived state for bus destination filter
    const uniqueBusDestinations = Array.from(new Set(eventsData.flatMap(e => e.destinations).map((d: any) => JSON.stringify({ id: d.id, name: d.name })))).map((s: any) => JSON.parse(s));

    useEffect(() => {
        if (activeTab === 'Daftar Bus') {
            const fetchBuses = async () => {
                setIsLoadingBuses(true);
                // If selectedBusDest is null, maybe fetch all? or fetch first dest?
                // Let's fetch all for now, logic in server action handles filter.
                const res = await getBuses(selectedBusDest || undefined);
                setBusesData(res);
                setIsLoadingBuses(false);

                // Also ensure events/destinations are loaded for the dropdown
                if (eventsData.length === 0) {
                    const events = await getEventsAdmin();
                    setEventsData(events);
                }
            };
            fetchBuses();
        }
    }, [activeTab, selectedBusDest, eventsData.length]);

    const handleSaveBus = async (formData: FormData) => {
        const name = formData.get('name') as string;
        const nopol = formData.get('nopol') as string;
        const seats = Number(formData.get('seats'));
        const destinationId = Number(formData.get('destinationId'));

        if (!destinationId) {
            alert("Pilih tujuan terlebih dahulu");
            return;
        }

        try {
            if (editingBus) {
                const res = await updateBus(editingBus.id, { name, nopol, seats, destinationId });
                if (res.success) {
                    setBusesData(prev => prev.map(b => b.id === editingBus.id ? res.bus : b));
                    setEditingBus(null);
                    setShowBusModal(false);
                } else {
                    alert(res.error);
                }
            } else {
                const res = await createBus({ name, nopol, seats, destinationId });
                if (res.success) {
                    setBusesData(prev => [...prev, res.bus]);
                    setShowBusModal(false);
                } else {
                    alert(res.error);
                }
            }
        } catch (e) {
            alert("Terjadi kesalahan teknis");
        }
    };

    const handleDeleteBus = async (id: number) => {
        if (!confirm("Yakin hapus bus ini?")) return;
        const res = await deleteBus(id);
        if (res.success) {
            setBusesData(prev => prev.filter(b => b.id !== id));
        } else {
            alert(res.error);
        }
    };

    // Fetch Events logic
    useEffect(() => {
        if (activeTab === 'Quota Management') {
            const loadEvents = async () => {
                setIsLoadingEvents(true);
                const data = await getEventsAdmin();
                setEventsData(data);
                setIsLoadingEvents(false);
            };
            loadEvents();
        }
    }, [activeTab]);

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

    const handleToggleEvent = async (id: number, current: boolean) => {
        if (!confirm(current ? "Nonaktifkan event ini?" : "Aktifkan event ini? Event aktif lain akan dinonaktifkan.")) return;
        await toggleEventStatus(id, !current);
        const data = await getEventsAdmin();
        setEventsData(data);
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

    const handleDeleteEvent = async (id: number) => {
        if (!confirm("Hapus event ini? Semua tujuan dalam event ini juga akan dihapus.")) return;
        const res = await deleteEvent(id);
        if (res.success) {
            const data = await getEventsAdmin();
            setEventsData(data);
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

    const handleDeleteDestination = async (destId: number) => {
        if (!confirm("Hapus tujuan ini?")) return;
        const res = await deleteDestination(destId);
        if (res.success) {
            const data = await getEventsAdmin();
            setEventsData(data);
        } else {
            alert(res.message);
        }
    };

    // Verification Modal State
    const [selectedRegistrant, setSelectedRegistrant] = useState<any>(null);
    const [isUpdating, setIsUpdating] = useState(false);

    const destinations = [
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

    // Debounce Search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    // Load Overview Stats
    useEffect(() => {
        const loadStats = async () => {
            const data = await getDashboardStats();
            if (data) {
                setRealStats(data);
            }
        };
        loadStats();
    }, []);

    // Fetch Registrants when tab is active, page changes, or filters change
    useEffect(() => {
        if (activeTab === 'Registrant' || activeTab === 'Verification') {
            const fetchRegistrants = async () => {
                setIsLoadingRegistrants(true);

                // Determine effective status filter
                // If Verification tab, FORCE filterStatus to 'Pending' (or just pass it directly if we want to hide the dropdown)
                // Actually, let's keep it simple: if Verification, pass 'Pending'. 
                // But wait, if I change the state `filterStatus`, it triggers this effect again.
                // Better strategy: Use a variable for the API call, don't necessarily sync it with the dropdown state if we want to isolate them.
                // OR: When entering Verification tab, setFilterStatus('Pending').

                let effectiveStatus = filterStatus;
                if (activeTab === 'Verification') {
                    effectiveStatus = 'Pending';
                }

                // Call server action with pagination, search, status, and tujuan filter
                const res = await getRegistrants(currentPage, 10, debouncedSearch, effectiveStatus, filterTujuan);
                setRegistrantsData(res.registrants);
                setTotalPages(res.totalPages);
                setTotalRegistrants(res.total);
                setIsLoadingRegistrants(false);
            };
            fetchRegistrants();
        }
    }, [activeTab, currentPage, debouncedSearch, filterStatus, filterTujuan]);

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, filterStatus, filterTujuan]);

    // Fetch traffic data when filter changes
    useEffect(() => {
        const fetchTraffic = async () => {
            const data = await getTrafficStats({
                type: trafficFilter.type,
                year: trafficFilter.year,
                month: trafficFilter.month
            });
            setTrafficData(data);
        };
        fetchTraffic();
    }, [trafficFilter]);

    const handleExport = async () => {
        try {
            setIsExporting(true);
            // Fetch ALL matching records (limit: -1), skip signed URLs for faster export
            const { registrants } = await getRegistrants(1, -1, debouncedSearch, filterStatus, filterTujuan, true);

            // Define CSV Headers
            const headers = ['Nama', 'NIK', 'No HP', 'Tujuan', 'Status', 'Tanggal Daftar'];

            // Format Data Rows
            const rows = registrants.map((r: any) => [
                `"${r.nama || ''}"`,
                `'${r.nik || ''}'`, // Add quote to force string in Excel (avoid scientific notation)
                `"${r.phone || ''}"`,
                `"${r.tujuan || ''}"`,
                `"${r.status || ''}"`,
                `"${r.createdAt ? new Date(r.createdAt).toLocaleString('id-ID') : ''}"`
            ]);

            // Combine into CSV String
            const csvContent = "data:text/csv;charset=utf-8,"
                + headers.join(",") + "\n"
                + rows.map(e => e.join(",")).join("\n");

            // Create Download Link
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", `Data_Pendaftar_BeraniMudik_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        } catch (error) {
            console.error("Export failed:", error);
            alert("Gagal mengunduh data. Silakan coba lagi.");
        } finally {
            setIsExporting(false);
        }
    };

    const handleVerify = async (status: 'Approved' | 'Rejected' | 'Pending') => {
        if (!selectedRegistrant) return;

        try {
            setIsUpdating(true);
            const result = await updateRegistrantStatus(selectedRegistrant.id, status);

            if (result.success) {
                // Update local data
                setRegistrantsData(prev => prev.map(r =>
                    r.id === selectedRegistrant.id ? { ...r, status } : r
                ));

                // Update stats locally (approximate) - Simplified for robustness
                // Ideally, we'd refetch stats, but for UI responsiveness we can just close the modal.

                setSelectedRegistrant(null);

                // If in Verification tab and status is no longer Pending, remove from view? 
                // YES, but filtered by useEffect or manually.
                if (activeTab === 'Verification' && status !== 'Pending') {
                    setRegistrantsData(prev => prev.filter(r => r.id !== selectedRegistrant.id));
                }

            } else {
                alert('Gagal memperbarui status');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Terjadi kesalahan saat memperbarui status');
        } finally {
            setIsUpdating(false);
        }
    };

    const handleDeleteRegistrant = async () => {
        if (!selectedRegistrant || !confirm("Apakah Anda yakin ingin MENGHAPUS data pendaftar ini? Tindakan ini tidak dapat dibatalkan.")) return;

        try {
            setIsUpdating(true);
            const res = await deleteRegistrant(selectedRegistrant.id);
            if (res.success) {
                setRegistrantsData(prev => prev.filter(r => r.id !== selectedRegistrant.id));
                setSelectedRegistrant(null);
            } else {
                alert(res.error);
            }
        } catch (e) {
            alert("Terjadi kesalahan saat menghapus.");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleUpdateDest = async (newDest: string) => {
        if (!selectedRegistrant) return;
        try {
            setIsUpdating(true);
            const res = await updateRegistrantDestination(selectedRegistrant.id, newDest);
            if (res.success) {
                setRegistrantsData(prev => prev.map(r =>
                    r.id === selectedRegistrant.id ? { ...r, tujuan: newDest } : r
                ));
                setSelectedRegistrant((prev: any) => ({ ...prev, tujuan: newDest })); // Update modal view too
                alert("Tujuan berhasil diubah.");
            } else {
                alert(res.error);
            }
        } catch (e) {
            alert("Terjadi kesalahan saat mengubah tujuan.");
        } finally {
            setIsUpdating(false);
        }
    };

    const stats = [
        { label: 'Total Pendaftar', value: realStats?.stats.total.toString() || '...', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Terverifikasi', value: realStats?.stats.verified.toString() || '...', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Menunggu', value: realStats?.stats.pending.toString() || '...', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Ditolak', value: realStats?.stats.rejected.toString() || '...', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
    ];

    const pieData = realStats?.chartData || CHART_DATA;

    return (
        <div className="min-h-screen bg-[#fcfcfd] flex">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200 flex flex-col hidden lg:flex">
                <div className="p-8 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-900 p-2 rounded-xl">
                            <Bus className="text-white w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="font-bold text-slate-900 leading-tight">BERANI MUDIK</h1>
                            <p className="text-[10px] uppercase font-bold text-slate-400">Admin Panel</p>
                        </div>
                    </div>
                </div>

                <nav className="p-6 space-y-2 flex-1">
                    {[
                        { label: 'Overview', icon: LayoutDashboard },
                        { label: 'Verification', icon: CheckCircle2 },
                        { label: 'Daftar Bus', icon: Bus },
                        { label: 'Registrant', icon: Users },
                        { label: 'Quota Management', icon: PieChartIcon },
                        { label: 'Notifications', icon: Bell },
                        { label: 'Settings', icon: Settings },
                    ].map((item) => (
                        <button
                            key={item.label}
                            onClick={() => handleTabChange(item.label)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === item.label
                                ? 'bg-blue-50 text-blue-700 shadow-sm shadow-blue-100'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all"
                    >
                        <LogOut size={20} />
                        Keluar Sistem
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Header */}
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold text-slate-900">{activeTab}</h2>
                        <div className="h-6 w-[1px] bg-slate-200 mx-2"></div>
                        <p className="text-sm text-slate-400 font-medium italic" suppressHydrationWarning>
                            {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                    </div>

                    <div className="flex items-center gap-6">

                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900 leading-none">Admin Dishub</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 bg-blue-100 border border-blue-200 rounded-xl flex items-center justify-center text-blue-700 font-bold">
                                AD
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                title="Keluar"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Dashboard Body */}
                <div className="p-8 space-y-8 overflow-y-auto">
                    {activeTab === 'Overview' && (
                        <>
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {stats.map((stat, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-5"
                                    >
                                        <div className={`p-4 rounded-2xl ${stat.bg}`}>
                                            <stat.icon className={`${stat.color} w-7 h-7`} />
                                        </div>
                                        <div>
                                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                                            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* CHART 1: Traffic Pendaftaran (24 Jam) */}
                                <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                                    <div className="flex justify-between items-center mb-8">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">Traffic 24 Jam</h3>
                                            <p className="text-xs text-slate-400 font-medium">Real-time pendaftaran hari ini</p>
                                        </div>
                                    </div>
                                    <div className="h-[250px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={[
                                                { time: '00:00', val: 10 }, { time: '04:00', val: 5 }, { time: '08:00', val: 45 },
                                                { time: '12:00', val: 120 }, { time: '16:00', val: 80 }, { time: '20:00', val: 40 },
                                                { time: '23:59', val: 15 }
                                            ]}>
                                                <defs>
                                                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                                <Area type="monotone" dataKey="val" stroke="#1e3a8a" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* CHART 2: Traffic Dynamic */}
                                <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">
                                                {trafficFilter.type === 'yearly' ? 'Traffic Tahunan' :
                                                    trafficFilter.type === 'monthly' ? `Traffic Bulanan (${trafficFilter.year})` :
                                                        `Traffic Harian (${new Date(0, trafficFilter.month).toLocaleString('id-ID', { month: 'long' })} ${trafficFilter.year})`}
                                            </h3>
                                            <p className="text-xs text-slate-400 font-medium">Tren pendaftaran berdasarkan waktu</p>
                                        </div>
                                        <div className="flex gap-2">
                                            {trafficFilter.type !== 'yearly' && (
                                                <select
                                                    value={trafficFilter.year}
                                                    onChange={(e) => setTrafficFilter({ ...trafficFilter, year: parseInt(e.target.value) })}
                                                    className="text-xs font-bold border border-slate-200 bg-white text-slate-700 rounded-lg px-3 py-2 outline-none focus:border-blue-500 cursor-pointer"
                                                >
                                                    {[2025, 2026, 2027].map(y => (
                                                        <option key={y} value={y}>{y}</option>
                                                    ))}
                                                </select>
                                            )}
                                            {trafficFilter.type === 'daily' && (
                                                <select
                                                    value={trafficFilter.month}
                                                    onChange={(e) => setTrafficFilter({ ...trafficFilter, month: parseInt(e.target.value) })}
                                                    className="text-xs font-bold border border-slate-200 bg-white text-slate-700 rounded-lg px-3 py-2 outline-none focus:border-blue-500 cursor-pointer"
                                                >
                                                    {Array.from({ length: 12 }, (_, i) => (
                                                        <option key={i} value={i}>{new Date(0, i).toLocaleString('id-ID', { month: 'short' })}</option>
                                                    ))}
                                                </select>
                                            )}
                                            <select
                                                value={trafficFilter.type}
                                                onChange={(e) => setTrafficFilter({ ...trafficFilter, type: e.target.value as any })}
                                                className="text-xs font-bold border border-slate-200 bg-white text-slate-700 rounded-lg px-3 py-2 outline-none focus:border-blue-500 cursor-pointer"
                                            >
                                                <option value="yearly">Semua</option>
                                                <option value="monthly">Per Tahun</option>
                                                <option value="daily">Per Bulan</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="h-[250px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={trafficData}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* CHART 3: Jumlah Kuota (Bar Chart) - REAL */}
                                <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                                    <div className="flex justify-between items-center mb-8">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">Penggunaan Kuota</h3>
                                            <p className="text-xs text-slate-400 font-medium">Jumlah pendaftar per tujuan</p>
                                        </div>
                                    </div>
                                    <div className="h-[250px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={realStats?.chartData || []}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                                                <Bar dataKey="used" name="Terpakai" stackId="a" fill="#3b82f6" barSize={30} />
                                                <Bar dataKey="available" name="Sisa Kuota" stackId="a" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={30} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* CHART 4: Sebaran Wilayah (Pie Chart) - REAL */}
                                <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col">
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">Sebaran Wilayah</h3>
                                    <p className="text-xs text-slate-400 font-medium mb-8">Persentase pendaftar berdasarkan tujuan</p>
                                    <div className="flex-1 flex flex-col justify-center items-center">
                                        <div className="h-[200px] w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie
                                                        data={pieData}
                                                        innerRadius={60}
                                                        outerRadius={80}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {pieData.map((entry: any, index: number) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-6">
                                            {pieData.slice(0, 4).map((item: any, i: number) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                                                    <span className="text-[10px] font-bold text-slate-600 truncate uppercase">{item.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {(activeTab === 'Registrant' || activeTab === 'Verification') && (
                        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{activeTab === 'Verification' ? 'Verifikasi Pendaftar Baru' : 'Data Semua Pendaftar'}</h3>
                                    <p className="text-xs text-slate-400 font-medium">{activeTab === 'Verification' ? 'Validasi data pendaftar yang masuk (Pending)' : 'Kelola seluruh data pendaftar dan statusnya'}</p>
                                </div>
                                <div className="flex gap-3 flex-wrap">
                                    {/* Moved Search Bar Here */}
                                    <div className="relative hidden md:block group">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                                        <input
                                            type="text"
                                            placeholder="Cari (Nama, NIK, HP)..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-56 transition-all"
                                        />
                                    </div>

                                    {/* Tujuan Filter */}
                                    <div className="relative">
                                        <button
                                            onClick={() => {
                                                setShowTujuanDropdown(!showTujuanDropdown);
                                                setShowFilterDropdown(false);
                                            }}
                                            className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition-all ${filterTujuan !== 'All' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                        >
                                            <MapPin size={16} />
                                            {filterTujuan === 'All' ? 'Tujuan' : (filterTujuan.length > 10 ? filterTujuan.slice(0, 10) + '...' : filterTujuan)}
                                        </button>

                                        {/* Tujuan Dropdown */}
                                        {showTujuanDropdown && (
                                            <div className="absolute top-full mt-2 left-0 w-64 max-h-80 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-2 animate-in fade-in zoom-in-95 duration-200 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                                                {destinations.map(tujuan => (
                                                    <button
                                                        key={tujuan}
                                                        onClick={() => { setFilterTujuan(tujuan); setShowTujuanDropdown(false); }}
                                                        className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-lg flex items-center justify-between transition-colors"
                                                    >
                                                        {tujuan === 'All' ? 'Semua Tujuan' : tujuan}
                                                        {filterTujuan === tujuan && <Check size={14} className="text-blue-600" />}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Status Filter */}
                                    {activeTab === 'Registrant' && (
                                        <div className="relative">
                                            <button
                                                onClick={() => {
                                                    setShowFilterDropdown(!showFilterDropdown);
                                                    setShowTujuanDropdown(false);
                                                }}
                                                className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition-all ${filterStatus !== 'All' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                            >
                                                <Filter size={16} />
                                                {filterStatus === 'All' ? 'Status' : filterStatus}
                                            </button>

                                            {/* Filter Dropdown */}
                                            {showFilterDropdown && (
                                                <div className="absolute top-full mt-2 left-0 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-2 animate-in fade-in zoom-in-95 duration-200">
                                                    {['All', 'Approved', 'Pending', 'Rejected'].map(status => (
                                                        <button
                                                            key={status}
                                                            onClick={() => { setFilterStatus(status); setShowFilterDropdown(false); }}
                                                            className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-lg flex items-center justify-between transition-colors"
                                                        >
                                                            {status === 'All' ? 'Semua Status' : status}
                                                            {filterStatus === status && <Check size={14} className="text-blue-600" />}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <button
                                        onClick={handleExport}
                                        disabled={isExporting}
                                        className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-xl text-xs font-bold hover:bg-blue-800 transition-all shadow-md shadow-blue-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isExporting ? (
                                            <span className="animate-pulse">Exporting...</span>
                                        ) : (
                                            <>
                                                <Download size={16} /> Export Excel
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50/50">
                                        <tr>
                                            <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Pendaftar</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">NIK</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tujuan</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal</th>
                                            <th className="px-8 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 font-medium">
                                        {isLoadingRegistrants ? (
                                            <tr>
                                                <td colSpan={6} className="px-8 py-8 text-center text-slate-400">Loading registrants...</td>
                                            </tr>
                                        ) : registrantsData.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="px-8 py-8 text-center text-slate-400">
                                                    {debouncedSearch || filterTujuan !== 'All' || filterStatus !== 'All' ? 'Tidak ditemukan data dengan filter ini.' : 'Belum ada pendaftar data.'}
                                                </td>
                                            </tr>
                                        ) : (
                                            registrantsData.map((row: any) => (
                                                <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                                                <User size={20} />
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-bold text-slate-900">{row.nama}</p>
                                                                <p className="text-xs text-slate-400">{row.phone}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-5">
                                                        <span className="text-sm text-slate-600 font-mono">{row.nik}</span>
                                                    </td>
                                                    <td className="px-6 py-5">
                                                        <div className="flex items-center gap-2">
                                                            <MapPin size={14} className="text-blue-500" />
                                                            <span className="text-sm text-slate-700">{row.tujuan}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-5">
                                                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${row.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                                            row.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                                                row.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                                    'bg-slate-100 text-slate-700'
                                                            }`}>
                                                            {row.status}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-5 text-sm text-slate-500">
                                                        {row.createdAt ? new Date(row.createdAt).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric'
                                                        }) : row.date}
                                                    </td>
                                                    <td className="px-8 py-5 text-center">
                                                        <button
                                                            onClick={() => setSelectedRegistrant(row)}
                                                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm ${activeTab === 'Verification'
                                                                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
                                                                : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                                                                }`}
                                                            title={activeTab === 'Verification' ? "Verifikasi Data" : "Lihat Detail"}
                                                        >
                                                            {activeTab === 'Verification' ? <Eye size={16} /> : <Eye size={16} />}
                                                            <span>{activeTab === 'Verification' ? 'Validasi' : 'Detail'}</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-8 border-t border-slate-50 flex justify-between items-center text-xs text-slate-400 font-bold">
                                <p>Menampilkan {registrantsData.length} data (Page {currentPage} of {totalPages}) ({totalRegistrants} total)</p>
                                <div className="flex gap-2">
                                    <button
                                        disabled={currentPage <= 1 || isLoadingRegistrants}
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                        className={`px-3 py-1 border border-slate-200 rounded-lg transition-all ${currentPage <= 1 || isLoadingRegistrants ? 'opacity-50 cursor-not-allowed' : 'hover:border-blue-600 hover:text-blue-600'}`}
                                    >
                                        Sebelumnya
                                    </button>
                                    <button
                                        disabled={currentPage >= totalPages || isLoadingRegistrants}
                                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                        className={`px-3 py-1 border border-slate-200 rounded-lg transition-all ${currentPage >= totalPages || isLoadingRegistrants ? 'opacity-50 cursor-not-allowed' : 'hover:border-blue-600 hover:text-blue-600'}`}
                                    >
                                        Selanjutnya
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Daftar Bus' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900">Armada Bus</h3>
                                    <p className="text-slate-500 text-sm">Kelola armada bus untuk setiap tujuan.</p>
                                </div>
                                <button
                                    onClick={() => { setEditingBus(null); setShowBusModal(true); }}
                                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2"
                                >
                                    <Plus size={20} /> Tambah Bus
                                </button>
                            </div>

                            {/* Filter Destination */}
                            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-4">
                                <Filter size={20} className="text-slate-400" />
                                <select
                                    className="bg-slate-50 border-none text-sm font-bold text-slate-700 rounded-lg p-2 focus:ring-0 cursor-pointer outline-none"
                                    value={selectedBusDest || ''}
                                    onChange={(e) => setSelectedBusDest(Number(e.target.value) || null)}
                                >
                                    <option value="">Semua Tujuan</option>
                                    {uniqueBusDestinations.map((d: any) => (
                                        <option key={d.id} value={d.id}>{d.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {isLoadingBuses ? (
                                    <div className="col-span-3 text-center py-10 text-slate-500">Loading buses...</div>
                                ) : busesData.length === 0 ? (
                                    <div className="col-span-3 text-center py-10 text-slate-400 flex flex-col items-center">
                                        <Bus size={48} className="mb-2 opacity-50" />
                                        <p>Belum ada data bus. Silakan tambahkan.</p>
                                    </div>
                                ) : (
                                    busesData.map((bus) => (
                                        <div key={bus.id} className="bg-white border boundary-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all relative group">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                                                    <Bus size={24} />
                                                </div>
                                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => { setEditingBus(bus); setShowBusModal(true); }}
                                                        className="p-2 text-slate-400 hover:bg-slate-50 hover:text-blue-600 rounded-lg transition-colors"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteBus(bus.id)}
                                                        className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>

                                            <h4 className="font-bold text-lg text-slate-900 mb-1">{bus.name}</h4>
                                            <div className="flex items-center gap-2 mb-4">
                                                <span className="bg-slate-100 text-slate-600 text-xs font-mono font-bold px-2 py-1 rounded">{bus.nopol}</span>
                                                <span className="text-xs text-slate-400">•</span>
                                                <span className="text-xs font-bold text-blue-600 tracking-wide">{bus.destination?.name}</span>
                                            </div>

                                            <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-slate-50">
                                                <div className="text-slate-500 font-medium">Kapasitas</div>
                                                <div className="font-bold text-slate-900">
                                                    {bus._count?.registrants || 0} <span className="text-slate-400 font-normal">/</span> {bus.seats} Kursi
                                                </div>
                                            </div>
                                            {/* Progress Bar */}
                                            <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${(bus._count?.registrants || 0) >= bus.seats ? 'bg-red-500' : 'bg-green-500'
                                                        }`}
                                                    style={{ width: `${Math.min(100, ((bus._count?.registrants || 0) / bus.seats) * 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* Bus Modal */}
                    {showBusModal && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                            <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
                                <h3 className="text-xl font-bold mb-4 text-slate-900">{editingBus ? 'Edit Bus' : 'Tambah Bus Baru'}</h3>
                                <form action={handleSaveBus} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Nama Armada</label>
                                        <input name="name" required placeholder="Contoh: Bus 01 (Pariwisata)" defaultValue={editingBus?.name} className="w-full border rounded-xl p-3 text-slate-900 bg-slate-50 focus:bg-white transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Nomor Polisi (Nopol)</label>
                                        <input name="nopol" required placeholder="Contoh: B 7777 AA" defaultValue={editingBus?.nopol} className="w-full border rounded-xl p-3 text-slate-900 bg-slate-50 focus:bg-white transition-colors uppercase" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Kapasitas Kursi</label>
                                        <input name="seats" type="number" required min="1" placeholder="50" defaultValue={editingBus?.seats} className="w-full border rounded-xl p-3 text-slate-900 bg-slate-50 focus:bg-white transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Tujuan</label>
                                        <select
                                            name="destinationId"
                                            required
                                            defaultValue={editingBus?.destinationId || selectedBusDest || ''}
                                            className="w-full border rounded-xl p-3 text-slate-900 bg-slate-50 focus:bg-white transition-colors"
                                        >
                                            <option value="" disabled>Pilih Tujuan</option>
                                            {uniqueBusDestinations.map((d: any) => (
                                                <option key={d.id} value={d.id}>{d.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex gap-3 pt-4">
                                        <button type="button" onClick={() => setShowBusModal(false)} className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl">Batal</button>
                                        <button type="submit" className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20">Simpan</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Quota Management' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900">Manajemen Event & Kuota</h3>
                                    <p className="text-slate-500 text-sm">Kelola periode mudik, tujuan, dan alokasi kursi.</p>
                                </div>
                                <button
                                    onClick={() => setShowEventModal(true)}
                                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2"
                                >
                                    <Plus size={20} />
                                    Buat Event Baru
                                </button>
                            </div>

                            {isLoadingEvents ? (
                                <div className="p-12 text-center text-slate-400">Loading events...</div>
                            ) : eventsData.length === 0 ? (
                                <div className="p-12 text-center border border-dashed border-slate-300 rounded-3xl">
                                    <p className="font-bold text-slate-500 mb-2">Belum ada event mudik.</p>
                                    <button onClick={() => setShowEventModal(true)} className="text-blue-600 text-sm font-bold hover:underline">Buat Sekarang</button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {eventsData.map(event => (
                                        <div key={event.id} className={`bg-white rounded-3xl border shadow-sm overflow-hidden transition-all ${event.isActive ? 'border-blue-200 shadow-md ring-1 ring-blue-100' : 'border-slate-200'}`}>
                                            <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/50">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${event.isActive ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                                                        <Calendar size={24} />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="text-lg font-bold text-slate-900">{event.name}</h4>
                                                            {event.isActive && <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">Aktif</span>}
                                                        </div>
                                                        <p className="text-xs text-slate-500 mt-1 font-medium flex items-center gap-2">
                                                            <Clock size={12} />
                                                            {new Date(event.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} - {new Date(event.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                        </p>
                                                        {event.departureDate && (
                                                            <p className="text-xs text-blue-600 mt-0.5 font-bold flex items-center gap-2">
                                                                <Bus size={12} />
                                                                Berangkat: {new Date(event.departureDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => setEditingEvent(event)}
                                                        className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
                                                        title="Edit Event"
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteEvent(event.id)}
                                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Hapus Event"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleEvent(event.id, event.isActive)}
                                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${event.isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                                                    >
                                                        {event.isActive ? 'Nonaktifkan' : 'Aktifkan Event'}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="p-6">
                                                <div className="flex justify-between items-center mb-4">
                                                    <h5 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                                                        <MapPin size={16} /> Daftar Tujuan & Kuota
                                                    </h5>
                                                    <button
                                                        onClick={() => setShowDestinationModal(event.id)}
                                                        className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                                                    >
                                                        + Tambah Tujuan
                                                    </button>
                                                </div>

                                                <div className="border rounded-2xl overflow-hidden">
                                                    <table className="w-full text-left text-sm">
                                                        <thead className="bg-slate-50">
                                                            <tr>
                                                                <th className="px-4 py-3 font-bold text-slate-500">Tujuan</th>
                                                                <th className="px-4 py-3 font-bold text-slate-500 text-center">Kuota (Daftar)</th>
                                                                <th className="px-4 py-3 font-bold text-slate-500 text-center">Kapasitas Bus</th>
                                                                <th className="px-4 py-3 font-bold text-slate-500 text-center">Terisi</th>
                                                                <th className="px-4 py-3 font-bold text-slate-500 text-center">Sisa</th>
                                                                <th className="px-4 py-3 font-bold text-slate-500 text-center">Aksi</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-slate-100">
                                                            {event.destinations.map((dest: any) => (
                                                                <tr key={dest.id}>
                                                                    <td className="px-4 py-3 font-medium text-slate-700">{dest.name}</td>
                                                                    <td className="px-4 py-3 text-center font-bold text-slate-900">{dest.quota}</td>
                                                                    <td className="px-4 py-3 text-center">
                                                                        <div className="flex flex-col items-center justify-center">
                                                                            <span className={`font-bold ${(dest.busCapacity || 0) < dest.quota ? 'text-red-500' : 'text-green-600'}`}>
                                                                                {dest.busCapacity || 0} Kursi
                                                                            </span>
                                                                            {(dest.busCapacity || 0) < dest.quota && (
                                                                                <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 mt-1">
                                                                                    <AlertCircle size={10} />
                                                                                    Kurang {dest.quota - (dest.busCapacity || 0)}
                                                                                </span>
                                                                            )}
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-4 py-3 text-center font-bold text-slate-700">{dest.used}</td>
                                                                    <td className={`px-4 py-3 text-center font-bold ${dest.remaining > 0 ? 'text-green-600' : 'text-red-500'}`}>{dest.remaining}</td>
                                                                    <td className="px-4 py-3 text-center">
                                                                        <div className="flex items-center justify-center gap-1">
                                                                            <button
                                                                                onClick={() => setEditingDestination({ eventId: event.id, dest })}
                                                                                className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
                                                                                title="Edit"
                                                                            >
                                                                                <Edit size={14} />
                                                                            </button>
                                                                            <button
                                                                                onClick={() => handleDeleteDestination(dest.id)}
                                                                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                                                title="Hapus"
                                                                            >
                                                                                <Trash2 size={14} />
                                                                            </button>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                            {event.destinations.length === 0 && (
                                                                <tr><td colSpan={6} className="p-4 text-center text-slate-400 italic">Belum ada tujuan</td></tr>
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
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 mb-1 text-red-600">Batas Pembatalan (Opsional)</label>
                                                <p className="text-[10px] text-slate-400 mb-1">Lewat tanggal ini, peserta TIDAK BISA membatalkan tiket.</p>
                                                <input name="cancellationDeadline" type="date" className="w-full border rounded-xl p-3 text-slate-900" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 mb-1 text-blue-600">Tanggal Keberangkatan</label>
                                                <input name="departureDate" type="date" className="w-full border rounded-xl p-3 text-slate-900" />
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
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 mb-1 text-red-600">Batas Pembatalan (Opsional)</label>
                                                <input name="cancellationDeadline" type="date" defaultValue={editingEvent.cancellationDeadline ? new Date(editingEvent.cancellationDeadline).toISOString().split('T')[0] : ''} className="w-full border rounded-xl p-3 text-slate-900" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 mb-1 text-blue-600">Tanggal Keberangkatan</label>
                                                <input name="departureDate" type="date" defaultValue={editingEvent.departureDate ? new Date(editingEvent.departureDate).toISOString().split('T')[0] : ''} className="w-full border rounded-xl p-3 text-slate-900" />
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
                        </div>
                    )}
                </div>
            </main>

            {/* Verification Modal */}
            <AnimatePresence>
                {selectedRegistrant && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedRegistrant(null)}
                            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden relative z-10 flex flex-col md:flex-row"
                        >
                            <button
                                onClick={() => setSelectedRegistrant(null)}
                                className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur rounded-full text-slate-500 hover:bg-slate-100 transition-colors z-20"
                            >
                                <X size={20} />
                            </button>

                            {/* Left Side: KTP Image */}
                            <div className="w-full md:w-1/2 bg-slate-950 flex items-center justify-center p-6 relative group">
                                <div className="absolute top-4 left-4 z-10 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur">
                                    Foto KTP
                                </div>
                                {selectedRegistrant.ktpUrl ? (
                                    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center bg-slate-900 rounded-lg overflow-hidden">
                                        {selectedRegistrant.ktpUrl.toLowerCase().endsWith('.pdf') ? (
                                            <div className="w-full h-full flex flex-col items-center justify-center p-4">
                                                <iframe
                                                    src={`${selectedRegistrant.ktpUrl}#toolbar=0`}
                                                    className="w-full h-[300px] md:h-full rounded-lg bg-white"
                                                    title="Dokumen KTP"
                                                />
                                                <a
                                                    href={selectedRegistrant.ktpUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="mt-4 text-xs text-blue-400 hover:text-white underline"
                                                >
                                                    Buka PDF di tab baru
                                                </a>
                                            </div>
                                        ) : (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={selectedRegistrant.ktpUrl}
                                                alt="KTP"
                                                className="max-w-full max-h-full object-contain"
                                            />
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-3 text-slate-500">
                                        <AlertCircle size={48} />
                                        <p className="font-medium">Tidak ada foto KTP</p>
                                    </div>
                                )}
                            </div>

                            {/* Right Side: Details */}
                            <div className="w-full md:w-1/2 p-8 flex flex-col">
                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold text-slate-900">{activeTab === 'Verification' ? 'Verifikasi Pendaftar' : 'Edit Data Pendaftar'}</h3>
                                    <p className="text-slate-500 text-sm">
                                        {activeTab === 'Verification' ? 'Periksa data di bawah ini dengan seksama.' : 'Perbarui data atau status pendaftar.'}
                                    </p>
                                </div>

                                <div className="space-y-6 flex-1 overflow-y-auto pr-2">
                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Data Diri</label>
                                        <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                                            <div>
                                                <p className="text-xs text-slate-500">Nama Lengkap</p>
                                                <p className="font-bold text-slate-900 text-lg">{selectedRegistrant.nama}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500">NIK (Nomor Induk Kependudukan)</p>
                                                <p className="font-mono font-bold text-slate-900 text-lg tracking-wider">{selectedRegistrant.nik}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500">Nomor WhatsApp</p>
                                                <p className="font-bold text-slate-900">{selectedRegistrant.phone}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Detail Perjalanan</label>

                                        {activeTab === 'Registrant' ? (
                                            <div className="bg-blue-50 p-4 rounded-xl space-y-2">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <MapPin size={20} className="text-blue-600" />
                                                    <span className="font-bold text-blue-900">Ubah Tujuan</span>
                                                </div>
                                                <select
                                                    className="w-full p-2 rounded-lg border-blue-200 bg-white text-sm font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                                                    value={selectedRegistrant.tujuan}
                                                    onChange={(e) => handleUpdateDest(e.target.value)}
                                                    disabled={isUpdating}
                                                >
                                                    {destinations.filter(d => d !== 'All').map(dest => (
                                                        <option key={dest} value={dest}>{dest}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        ) : (
                                            <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-4">
                                                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                                                    <MapPin size={24} />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-blue-500 font-bold uppercase">Tujuan Mudik</p>
                                                    <p className="font-bold text-blue-900 text-lg">{selectedRegistrant.tujuan}</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Assigned Bus Display */}
                                        {activeTab === 'Registrant' && selectedRegistrant.status === 'Approved' && (
                                            <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="bg-slate-200 p-2 rounded-lg text-slate-600">
                                                        <Bus size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-500 font-bold uppercase">Armada Bus</p>
                                                        {selectedRegistrant.bus ? (
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-bold text-slate-900">{selectedRegistrant.bus.name}</p>
                                                                <span className="text-xs font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-600 font-bold">{selectedRegistrant.bus.nopol}</span>
                                                            </div>
                                                        ) : (
                                                            <p className="text-sm font-bold text-amber-600 italic">Belum dapat bus (Menunggu alokasi)</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                                        {activeTab === 'Registrant' ? (
                                            <div className="flex gap-2">
                                                {['Pending', 'Approved', 'Rejected'].map(status => (
                                                    <button
                                                        key={status}
                                                        onClick={() => handleVerify(status as any)}
                                                        disabled={isUpdating}
                                                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold uppercase transition-all ${selectedRegistrant.status === status
                                                            ? (status === 'Approved' ? 'bg-green-600 text-white' : status === 'Pending' ? 'bg-amber-500 text-white' : 'bg-red-600 text-white')
                                                            : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                                                            }`}
                                                    >
                                                        {status}
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter ${selectedRegistrant.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                                selectedRegistrant.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                                    selectedRegistrant.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                                                }`}>
                                                {selectedRegistrant.status}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-8 border-t border-slate-100 pt-6">
                                    {activeTab === 'Verification' ? (
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                onClick={() => handleVerify('Rejected')}
                                                disabled={isUpdating}
                                                className="py-3 px-4 rounded-xl border border-red-200 text-red-600 font-bold hover:bg-red-50 hover:border-red-300 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                            >
                                                <X size={18} /> Tolak
                                            </button>
                                            <button
                                                onClick={() => handleVerify('Approved')}
                                                disabled={isUpdating}
                                                className="py-3 px-4 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
                                            >
                                                {isUpdating ? (
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                ) : (
                                                    <>
                                                        <Check size={18} /> Setujui
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                                            <p className="text-xs text-slate-400 font-bold w-1/2">
                                                Tindakan Berbahaya
                                            </p>
                                            <button
                                                onClick={handleDeleteRegistrant}
                                                disabled={isUpdating}
                                                className="flex-1 py-2 px-4 rounded-lg bg-red-100 text-red-600 font-bold hover:bg-red-200 transition-all flex items-center justify-center gap-2 text-sm"
                                            >
                                                <Trash2 size={16} /> Hapus Data
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )
                }
            </AnimatePresence>
        </div>
    );
}

export default function AdminDashboard() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
        }>
            <AdminDashboardContent />
        </Suspense>
    );
}
