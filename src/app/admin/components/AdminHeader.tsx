import React, { useState, useRef, useEffect } from 'react';
import { LogOut, Menu, ChevronDown, User, Settings, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type AdminHeaderProps = {
    title: string;
    onToggleSidebar: () => void;
    onLogout: () => void;
};

export default function AdminHeader({ title, onToggleSidebar, onLogout }: AdminHeaderProps) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="h-20 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-40 shadow-sm lg:shadow-none">
            <div className="flex items-center gap-4">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h2 className="text-lg lg:text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
                    <p className="text-[10px] sm:text-xs text-slate-400 font-medium italic hidden sm:block" suppressHydrationWarning>
                        {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
                {/* 🔔 Notifications (Hidden on very small screens) */}
                <button className="hidden sm:flex p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-all relative group">
                    <Bell size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                {/* 👤 User Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className={`flex items-center gap-2 lg:gap-3 p-1.5 pr-3 rounded-2xl transition-all border ${isProfileOpen ? 'bg-slate-50 border-slate-200 shadow-sm' : 'border-transparent hover:bg-slate-50'
                            }`}
                    >
                        <div className="w-9 h-9 lg:w-10 lg:h-10 bg-blue-100 border border-blue-200 rounded-xl flex items-center justify-center text-blue-700 font-black text-xs lg:text-sm shadow-sm">
                            AD
                        </div>
                        <div className="text-left hidden sm:block">
                            <p className="text-xs lg:text-sm font-bold text-slate-900 leading-none">Admin Dishub</p>
                            <p className="text-[9px] text-slate-400 font-black uppercase mt-1 tracking-wider">Super Admin</p>
                        </div>
                        <motion.div
                            animate={{ rotate: isProfileOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-slate-400"
                        >
                            <ChevronDown size={16} strokeWidth={2.5} />
                        </motion.div>
                    </button>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                        {isProfileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] border border-slate-100 py-2 z-50 overflow-hidden"
                            >
                                <div className="px-4 py-3 mb-1 border-b border-slate-50 sm:hidden">
                                    <p className="text-sm font-bold text-slate-900">Admin Dishub</p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">Super Admin</p>
                                </div>

                                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors group">
                                    <User size={18} className="text-slate-400 group-hover:text-blue-600" />
                                    <span className="font-semibold">Profil Saya</span>
                                </button>

                                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors group">
                                    <Settings size={18} className="text-slate-400 group-hover:text-blue-600" />
                                    <span className="font-semibold">Pengaturan</span>
                                </button>

                                <div className="h-px bg-slate-50 my-1" />

                                <button
                                    onClick={() => {
                                        setIsProfileOpen(false);
                                        onLogout();
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors group"
                                >
                                    <LogOut size={18} className="text-red-400 group-hover:text-red-600" />
                                    <span className="font-black uppercase tracking-wider text-[11px]">Keluar Aplikasi</span>
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
}

