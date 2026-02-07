'use client';

import React from 'react';
import QuotaManager from '../components/QuotaManager';

export default function KuotaPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Manajemen Kuota</h2>
                <p className="text-slate-500 font-medium">Atur periode event, tujuan, dan alokasi kursi mudik.</p>
            </div>
            <QuotaManager />
        </div>
    );
}
