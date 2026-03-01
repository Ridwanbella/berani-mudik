'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Loading from './loading';
import { checkAuth, logoutAdmin } from '@/actions/auth';
import { ToastProvider } from './components/ToastProvider';

// 🌐 Global Loading Context for Database Sync
const LoadingContext = createContext({
    setIsLoading: (loading: boolean) => { },
});

export const useLoading = () => useContext(LoadingContext);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isDataLoading, setIsDataLoading] = useState(false);

    const isLoginPage = pathname === '/admin/login';

    // 🛡️ Auth Guard
    useEffect(() => {
        const verifyAuth = async () => {
            if (!isLoginPage) {
                const isAuth = await checkAuth();
                if (!isAuth) {
                    router.push('/admin/login');
                }
            }
        };
        verifyAuth();
    }, [pathname, isLoginPage, router]);

    // 🔄 Auto-trigger on navigation
    useEffect(() => {
        if (!isLoginPage) {
            setIsTransitioning(true);
            const timer = setTimeout(() => setIsTransitioning(false), 800);
            return () => clearTimeout(timer);
        }
    }, [pathname, isLoginPage]);

    const handleLogout = async () => {
        await logoutAdmin();
        router.push('/admin/login');
    };

    const getPageTitle = () => {
        const routes: Record<string, string> = {
            '/admin/dashboard': 'Dashboard Overview',
            '/admin/data-pemudik': 'Data Pendaftar Pemudik',
            '/admin/armada': 'Manajemen Armada Bus',
            '/admin/kuota': 'Pengaturan Kuota',
            '/admin/verifikasi': 'Panel Verifikasi',
            '/admin/notifikasi': 'Pusat Notifikasi',
            '/admin/pengaturan': 'Pengaturan Sistem',
        };
        return routes[pathname] || 'Admin Panel';
    };

    if (isLoginPage) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-md"
                >
                    {children}
                </motion.div>
            </div>
        );
    }

    return (
        <ToastProvider>
            <LoadingContext.Provider value={{ setIsLoading: setIsDataLoading }}>
                <div className="flex h-screen bg-[#fcfcfd] overflow-hidden font-sans">
                    {/* 🚌 DATABASE-SYNCED LAZY LOAD */}
                    <AnimatePresence>
                        {(isTransitioning || isDataLoading) && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[99999]"
                            >
                                <Loading />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AdminSidebar
                        isOpen={isSidebarOpen}
                        onClose={() => setIsSidebarOpen(false)}
                        onLogout={handleLogout}
                    />

                    <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative border-l border-slate-100/50">
                        <AdminHeader
                            title={getPageTitle()}
                            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                            onLogout={handleLogout}
                        />

                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 no-scrollbar scroll-smooth relative">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={pathname}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                    className="max-w-[1400px] mx-auto w-full"
                                >
                                    {children}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </main>
                </div>
            </LoadingContext.Provider>
        </ToastProvider>
    );
}
