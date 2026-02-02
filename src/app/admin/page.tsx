'use client';

import React, { useState, useEffect } from 'react';
import { getDashboardStats } from '@/actions/dashboard';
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
    LayoutDashboard
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_REGISTRANTS, CHART_DATA } from '@/lib/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('Overview');
    const [searchTerm, setSearchTerm] = useState('');

    const COLORS = ['#1e3a8a', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];

    // ... imports 
    // imports moved to top

    // ... inside AdminDashboard component
    const [realStats, setRealStats] = useState<any>(null);

    useEffect(() => {
        const loadStats = async () => {
            const data = await getDashboardStats();
            if (data) setRealStats(data);
        };
        loadStats();
    }, []);

    const stats = [
        { label: 'Total Pendaftar', value: realStats?.stats.total.toString() || '...', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Terverifikasi', value: realStats?.stats.verified.toString() || '...', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Menunggu', value: realStats?.stats.pending.toString() || '...', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Ditolak', value: realStats?.stats.rejected.toString() || '...', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
    ];

    // Use realStats.chartData for PieChart if available
    const pieData = realStats?.chartData || CHART_DATA;
    // Use realStats.recentRegistrants for Table if available
    const tableData = realStats?.recentRegistrants || MOCK_REGISTRANTS;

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
                        { label: 'Registrants', icon: Users },
                        { label: 'Quota Management', icon: PieChartIcon },
                        { label: 'Notifications', icon: Bell },
                        { label: 'Settings', icon: Settings },
                    ].map((item) => (
                        <button
                            key={item.label}
                            onClick={() => setActiveTab(item.label)}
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
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all">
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
                        <p className="text-sm text-slate-400 font-medium italic">Senin, 1 Maret 2026</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Cari pendaftar..."
                                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white w-64 transition-all"
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900 leading-none">Admin Dishub</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 bg-blue-100 border border-blue-200 rounded-xl flex items-center justify-center text-blue-700 font-bold">
                                AD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Body */}
                <div className="p-8 space-y-8 overflow-y-auto">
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

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Chart */}
                        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Traffic Pendaftaran</h3>
                                    <p className="text-xs text-slate-400 font-medium">Real-time pendaftaran masuk 24 jam terakhir</p>
                                </div>
                                <select className="text-xs font-bold border-slate-100 bg-slate-50 rounded-lg px-3 py-2 outline-none">
                                    <option>Hari Ini</option>
                                    <option>7 Hari Terakhir</option>
                                </select>
                            </div>
                            <div className="h-[300px] w-full">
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
                                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Area type="monotone" dataKey="val" stroke="#1e3a8a" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Distribution Chart */}
                        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Sebaran Wilayah</h3>
                            <p className="text-xs text-slate-400 font-medium mb-8">Pendaftar terbanyak berdasarkan tujuan</p>
                            <div className="flex-1 flex flex-col justify-center items-center">
                                <div className="h-[200px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={CHART_DATA}
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {CHART_DATA.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-6">
                                    {CHART_DATA.slice(0, 4).map((item, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                                            <span className="text-[10px] font-bold text-slate-600 truncate uppercase">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Registrants Table */}
                    <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">Data Pendaftar Terbaru</h3>
                                <p className="text-xs text-slate-400 font-medium">Monitoring pendaftaran yang masuk secara berkelanjutan</p>
                            </div>
                            <div className="flex gap-3">
                                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                                    <Filter size={16} /> Filter
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-xl text-xs font-bold hover:bg-blue-800 transition-all shadow-md shadow-blue-900/10">
                                    <Download size={16} /> Export Excel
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
                                    {MOCK_REGISTRANTS.map((row) => (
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
                                                {row.date}
                                            </td>
                                            <td className="px-8 py-5 text-center">
                                                <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                                                    <ExternalLink size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-8 border-t border-slate-50 flex justify-between items-center text-xs text-slate-400 font-bold">
                            <p>Menampilkan 6 dari 1,248 pendaftar</p>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 border border-slate-200 rounded-lg opacity-50 cursor-not-allowed">Sebelumnya</button>
                                <button className="px-3 py-1 border border-slate-200 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all">Selanjutnya</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
