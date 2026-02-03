'use client';

import React, { useState, useEffect } from 'react';
import { getActiveEvent } from '@/actions/event';
import { submitRegistration } from '@/actions/register';
import {
    User,
    CreditCard,
    Phone,
    MapPin,
    Upload,
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegistrationForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        nik: '',
        nama: '',
        phone: '',
        email: '',
        asal: '',
        tujuan: '',
        jumlahPeserta: '1',
        kategori: 'Umum',

        syaratOk: false
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [ktpFile, setKtpFile] = useState<File | null>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // New Event State
    const [activeEvent, setActiveEvent] = useState<any>(null);
    const [isLoadingEvent, setIsLoadingEvent] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            const event = await getActiveEvent();
            setActiveEvent(event);
            setIsLoadingEvent(false);
        };
        fetchEvent();
    }, []);

    const nextStep = () => {
        if (!validateStep()) return;
        setStep(s => s + 1);
    }
    const prevStep = () => setStep(s => s - 1);

    const validateStep = () => {
        const newErrors: Record<string, string> = {};

        if (step === 1) {
            if (!formData.nik || formData.nik.length !== 16) {
                newErrors.nik = "NIK harus 16 digit";
            }
            if (!formData.nama || formData.nama.length < 3) {
                newErrors.nama = "Nama terlalu pendek (min. 3 karakter)";
            }
            if (!ktpFile) {
                newErrors.ktpFile = "Wajib upload foto KTP";
            }
            if (!formData.phone) {
                newErrors.phone = "Nomor WhatsApp wajib diisi";
            }
        }
        if (step === 2) {
            if (!formData.tujuan) {
                newErrors.tujuan = "Mohon pilih salah satu tujuan";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // moved import to top

    // ... inside component
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formPayload = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (key === 'syaratOk') {
                if (value) formPayload.append(key, 'on');
            } else {
                formPayload.append(key, value.toString());
            }
        });

        if (ktpFile) {
            formPayload.append('ktpFile', ktpFile);
        }

        if (activeEvent) {
            formPayload.append('eventId', activeEvent.id.toString());
        }

        const result = await submitRegistration(null, formPayload);

        if (result.success) {
            setIsSuccess(true);
        } else {
            alert(result.message || "Terjadi kesalahan");
        }
        setIsSubmitting(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (errors.ktpFile) {
            setErrors(prev => ({ ...prev, ktpFile: '' }));
        }
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 2 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, ktpFile: "Ukuran file maksimal 2MB!" }));
                e.target.value = '';
                return;
            }
            setKtpFile(file);
        }
    };

    if (isLoadingEvent) {
        return (
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-12 text-center max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-500">Memuat info event...</p>
            </div>
        );
    }

    if (!activeEvent || !activeEvent.isActive) {
        return (
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-12 text-center max-w-3xl mx-auto">
                <AlertCircle size={48} className="mx-auto text-amber-500 mb-4" />
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Pendaftaran Belum Dibuka</h2>
                <p className="text-slate-500 mb-6">Mohon maaf, saat ini tidak ada event mudik yang sedang aktif atau pendaftaran telah ditutup.</p>
                <div className="p-4 bg-slate-50 rounded-xl inline-block text-left">
                    <p className="text-sm text-slate-600"><strong>Info:</strong> Pantau terus media sosial kami untuk informasi pembukaan pendaftaran selanjutnya.</p>
                </div>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-green-100 text-center max-w-2xl mx-auto"
            >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Pendaftaran Berhasil!</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                    Terima kasih {formData.nama}. Data pendaftaran Anda untuk event <strong>{activeEvent.name}</strong> telah kami terima.
                    <br /><br />
                    Notifikasi konfirmasi akan dikirimkan ke nomor WhatsApp <strong>{formData.phone}</strong>.
                </p>
                <button
                    onClick={() => window.location.href = '/'}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
                >
                    Kembali ke Beranda
                </button>
            </motion.div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="bg-slate-50 border-b border-slate-100 px-8 py-4 flex justify-between items-center">
                <div className="flex gap-2">
                    {[1, 2, 3].map(i => (
                        <div
                            key={i}
                            className={`h-2 w-12 rounded-full transition-all duration-300 ${step >= i ? 'bg-blue-600' : 'bg-slate-200'}`}
                        ></div>
                    ))}
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Langkah {step} dari 3</span>
            </div>

            <form onSubmit={handleSubmit} className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Data Identitas</h3>
                                <div className="flex items-center gap-2 mb-6">
                                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-md">{activeEvent.name}</span>
                                    <p className="text-slate-500 text-sm">Pastikan data sesuai dengan KTP/KK asli Anda.</p>
                                </div>
                            </div>

                            {/* ... Fields ... */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <CreditCard size={16} className="text-blue-500" /> NIK (Nomor Induk Kependudukan)
                                    </label>
                                    <input
                                        type="text"
                                        name="nik"
                                        placeholder="16 digit angka NIK"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400 bg-white"
                                        required
                                        maxLength={16}
                                        value={formData.nik}
                                        onChange={handleInputChange}
                                    />
                                    {errors.nik && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.nik}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Upload size={16} className="text-blue-500" /> Upload KTP (Maks. 2MB)
                                    </label>
                                    <input
                                        type="file"
                                        name="ktpFile"
                                        accept="image/*,.pdf"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white text-slate-900 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        required
                                        onChange={handleFileChange}
                                    />
                                    {errors.ktpFile && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.ktpFile}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <User size={16} className="text-blue-500" /> Nama Lengkap (Sesuai KTP)
                                    </label>
                                    <input
                                        type="text"
                                        name="nama"
                                        placeholder="Masukkan nama lengkap"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400 bg-white"
                                        required
                                        value={formData.nama}
                                        onChange={handleInputChange}
                                    />
                                    {errors.nama && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.nama}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <Phone size={16} className="text-blue-500" /> Nomor WhatsApp Aktif
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Contoh: 081234567890"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400 bg-white"
                                        required
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                    />
                                    {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.phone}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        Kategori Pemudik
                                    </label>
                                    <select
                                        name="kategori"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white text-slate-900"
                                        value={formData.kategori}
                                        onChange={handleInputChange}
                                    >
                                        <option>Umum</option>
                                        <option>Mahasiswa / Pelajar</option>
                                        <option>Lansia</option>
                                        <option>Difabel</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
                                >
                                    Lanjut ke Data Perjalanan
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Rencana Perjalanan</h3>
                                <p className="text-slate-500 text-sm mb-6">Pilih kabupaten tujuan Anda untuk event <strong>{activeEvent.name}</strong>.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                        <MapPin size={16} className="text-blue-500" /> Kabupaten/Kota Tujuan
                                    </label>
                                    <select
                                        name="tujuan"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white text-slate-900"
                                        required
                                        value={formData.tujuan}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">-- Pilih Tujuan --</option>
                                        {activeEvent.destinations.map((dest: any) => (
                                            <option key={dest.id} value={dest.name}>{dest.name}</option>
                                        ))}
                                    </select>
                                    {errors.tujuan && <p className="text-red-500 text-xs mt-1 font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.tujuan}</p>}
                                </div>

                                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-4">
                                    <AlertCircle className="text-amber-600 flex-shrink-0" />
                                    <p className="text-sm text-amber-800 leading-relaxed">
                                        Kuota untuk tujuan <strong>{formData.tujuan || 'Kabupaten'}</strong> saat ini masih tersedia. Pendaftaran akan ditutup jika kuota telah terpenuhi. <strong>Jika penuh, Anda otomatis masuk daftar cadangan (Reserved)</strong>.
                                    </p>
                                </div>
                            </div>

                            <div className="pt-6 flex gap-4">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="flex-1 bg-slate-100 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                                >
                                    <ArrowLeft size={20} />
                                    Kembali
                                </button>
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="flex-[2] bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
                                >
                                    Terakhir: Verifikasi
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Konfirmasi Akhir</h3>
                                <p className="text-slate-500 text-sm mb-6">Tinjau kembali data Anda sebelum mengirimkan pendaftaran.</p>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-slate-500 text-sm">NIK</span>
                                    <span className="font-bold text-slate-800">{formData.nik}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-slate-500 text-sm">Nama</span>
                                    <span className="font-bold text-slate-800">{formData.nama}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="text-slate-500 text-sm">Tujuan</span>
                                    <span className="font-bold text-blue-600">{formData.tujuan}</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                <input
                                    type="checkbox"
                                    name="syaratOk"
                                    id="syaratOk"
                                    className="mt-1 w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all"
                                    required
                                    checked={formData.syaratOk}
                                    onChange={handleInputChange}
                                />
                                <label htmlFor="syaratOk" className="text-sm text-blue-900 leading-relaxed cursor-pointer">
                                    Saya menyatakan bahwa data yang saya masukkan adalah benar dan siap mengikuti protokol keberangkatan yang ditetapkan oleh Dinas Perhubungan Prov. Sulteng.
                                </label>
                            </div>

                            <div className="pt-6 flex gap-4">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    disabled={isSubmitting}
                                    className="flex-1 bg-slate-100 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                                >
                                    <ArrowLeft size={20} />
                                    Kembali
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting || !formData.syaratOk}
                                    className={`flex-[2] bg-blue-900 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-800 active:scale-95'}`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Memproses...
                                        </>
                                    ) : (
                                        <>
                                            Daftar Sekarang
                                            <CheckCircle2 size={20} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </div>
    );
}
