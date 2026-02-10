'use client';

import React from 'react';
import QuotaManager from '../components/QuotaManager';

import { motion } from 'framer-motion';

export default function KuotaPage() {
    return (
        <div className="space-y-10 pb-20">
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
                <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Manajemen Kuota Mudik</h2>
                    <p className="text-slate-500 font-medium">Pengaturan periode mudik, tujuan, dan alokasi kursi penumpang.</p>
                </div>
            </motion.div>

            <QuotaManager />
        </div>
    );
}
