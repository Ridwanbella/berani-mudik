import RegistrationForm from '@/components/RegistrationForm';
import { Bus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="h-20 bg-white border-b border-slate-200">
                <div className="container mx-auto px-4 h-full flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <Bus className="text-blue-600 w-8 h-8" />
                        <h1 className="text-xl font-bold text-slate-900">BERANI MUDIK</h1>
                    </Link>
                    <Link href="/" className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">
                        <ArrowLeft size={18} />
                        Kembali ke Beranda
                    </Link>
                </div>
            </header>

            <main className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-black text-blue-950 mb-4">Formulir Pendaftaran</h2>
                            <p className="text-slate-500">Isi data diri Anda dengan lengkap dan benar untuk mendapatkan tiket mudik gratis.</p>
                        </div>
                        <RegistrationForm />
                    </div>
                </div>
            </main>
        </div>
    );
}
