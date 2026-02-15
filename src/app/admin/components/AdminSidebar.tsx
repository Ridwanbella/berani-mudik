'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    Bus,
    Calendar,
    MapPin,
    Map,
    CheckCircle2,
    Bell,
    Settings,
    LogOut,
    X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SIDEBAR_CONFIG = [
    {
        title: 'Utama',
        items: [
            { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        ]
    },
    {
        title: 'Manajemen',
        items: [
            { label: 'Pemudik', href: '/admin/data-pemudik', icon: Users },
            { label: 'Armada', href: '/admin/armada', icon: Bus },
            { label: 'Event', href: '/admin/events', icon: Calendar },
            { label: 'Lokasi', href: '/admin/lokasi', icon: MapPin },
            { label: 'Rute', href: '/admin/rute', icon: Map },
            { label: 'Verifikasi', href: '/admin/verifikasi', icon: CheckCircle2 },
        ]
    },
    {
        title: 'Sistem',
        items: [
            { label: 'Notifikasi', href: '/admin/notifikasi', icon: Bell },
            { label: 'Pengaturan', href: '/admin/pengaturan', icon: Settings },
        ]
    }
];

type AdminSidebarProps = {
    isOpen: boolean;
    onClose: () => void;
    onLogout: () => void;
};

export default function AdminSidebar({ isOpen, onClose, onLogout }: AdminSidebarProps) {
    const pathname = usePathname();

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-white border-r border-slate-100 shadow-[20px_0_60px_-15px_rgba(0,0,0,0.03)] relative z-50">
            {/* 🏷️ MINIMALIST BRANDING SECTION (Aligned with Header) */}
            <div className="h-20 px-6 flex items-center justify-between border-b border-slate-100/50">
                <Link href="/admin/dashboard" className="block outline-none decoration-transparent group">
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="flex items-center gap-3.5 cursor-pointer"
                    >
                        <div className="relative">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-500/10 transition-shadow">
                                <Bus size={20} className="group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center border-2 border-slate-50 shadow-sm z-10">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="font-bold text-slate-900 leading-none text-lg tracking-tight">
                                BERANI<span className="text-blue-600 ml-0.5">MUDIK</span>
                            </h1>
                            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-1">Sulteng Express</p>
                        </div>
                    </motion.div>
                </Link>
                <button onClick={onClose} className="lg:hidden p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-all active:scale-95">
                    <X size={20} />
                </button>
            </div>

            {/* Navigation: Compact, Spaced, Interactive */}
            <nav className="flex-1 px-4 overflow-y-auto no-scrollbar space-y-5 py-6">
                {SIDEBAR_CONFIG.map((section, idx) => (
                    <div key={idx} className="space-y-1">
                        <motion.h3
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="px-4 text-[9px] font-bold text-slate-300 uppercase tracking-[0.25em] mb-2"
                        >
                            {section.title}
                        </motion.h3>
                        <div className="space-y-0.5">
                            {section.items.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onClose}
                                        className={`group relative flex items-center px-4 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-300 ${isActive
                                            ? 'text-blue-600'
                                            : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/80'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3 relative z-10">
                                            <div className={`transition-all duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                                                <item.icon
                                                    size={18}
                                                    strokeWidth={isActive ? 2.5 : 2}
                                                    className={isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600 transition-colors'}
                                                />
                                            </div>
                                            <span className="tracking-tight">{item.label}</span>
                                        </div>

                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.div
                                                    layoutId="nav-bg"
                                                    className="absolute inset-0 bg-blue-50/60 rounded-xl -z-0"
                                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                                />
                                            )}
                                        </AnimatePresence>

                                        {isActive && (
                                            <motion.div
                                                layoutId="nav-indicator"
                                                className="absolute left-1 w-0.5 h-5 bg-blue-600 rounded-full"
                                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Footer: Compact Modern Card */}
            <div className="p-4 mt-auto">
                <div className="bg-slate-50/60 backdrop-blur-sm rounded-3xl p-4 flex flex-col gap-3 border border-slate-100/50">
                    <div className="flex items-center gap-3 px-1">
                        <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-black text-blue-600 shadow-sm text-xs">
                            AD
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] font-black text-slate-900 truncate tracking-tight">Admin Dishub</p>
                            <div className="flex items-center gap-1 mt-0.5">
                                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest leading-none">Super Admin</p>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider text-red-500 hover:bg-red-50 bg-white border border-red-100/30 shadow-sm transition-all active:scale-95 group"
                    >
                        <LogOut size={13} strokeWidth={2.5} />
                        <span>Keluar</span>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="w-[240px] hidden lg:block h-screen sticky top-0 bg-white">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] lg:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 left-0 w-[240px] z-[101] lg:hidden h-full shadow-2xl"
                        >
                            <SidebarContent />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
