'use client';

import React, { useState, useEffect } from 'react';
import { getLandingStats } from '@/actions/landing-stats';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bus,
  MapPin,
  Users,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Clock,
  ShieldCheck,
  Smartphone,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [realStats, setRealStats] = useState({
    totalQuota: 0,
    totalRegistered: 0,
    remainingQuota: 0,
    totalVerified: 0,
    eventName: 'Loading...',
    eventYear: new Date().getFullYear(),
    registrationStart: null as Date | null,
    registrationEnd: null as Date | null,
    departureDate: null as Date | null
  });

  useEffect(() => {
    const fetchStats = async () => {
      const data = await getLandingStats();
      setRealStats({
        ...data,
        registrationStart: data.registrationStart ? new Date(data.registrationStart) : null,
        registrationEnd: data.registrationEnd ? new Date(data.registrationEnd) : null,
        departureDate: data.departureDate ? new Date(data.departureDate) : null
      });
    };
    fetchStats();
  }, []);

  const stats = [
    { label: 'Total Kuota', value: realStats.totalQuota.toLocaleString('id-ID'), icon: Users, color: 'text-blue-600' },
    { label: 'Terdaftar', value: realStats.totalRegistered.toLocaleString('id-ID'), icon: CheckCircle2, color: 'text-green-600' },
    { label: 'Sisa Kuota', value: realStats.remainingQuota.toLocaleString('id-ID'), icon: Info, color: 'text-amber-600' },
  ];

  const formatDate = (date: Date | null) => {
    if (!date) return '-';
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const kabupaten = [
    "Kota Palu", "Banggai", "Banggai Kepulauan", "Banggai Laut", "Buol",
    "Donggala", "Morowali", "Morowali Utara", "Parigi Moutong", "Poso",
    "Sigi", "Tojo Una-Una", "Tolitoli"
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-900 p-2 rounded-lg">
              <Bus className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className={`font-bold text-lg leading-tight ${scrolled ? 'text-blue-900' : 'text-blue-900'}`}>
                BERANI MUDIK <span className="text-amber-500">{realStats.eventYear}</span>
              </h1>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">Dishub Prov. Sulawesi Tengah</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
            <a href="#" className="hover:text-blue-600 transition-colors">Beranda</a>
            <a href="#tata-cara" className="hover:text-blue-600 transition-colors">Tata Cara</a>
            <a href="#kuota" className="hover:text-blue-600 transition-colors">Cek Kuota</a>
            <Link href="/cek-status" className="hover:text-blue-600 transition-colors">Cek Status</Link>
            <a href="/admin/login" className="bg-blue-900 text-white px-5 py-2 rounded-full hover:bg-blue-800 transition-all shadow-md active:scale-95">
              Login Admin
            </a>
          </div>

          <button className="md:hidden text-blue-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50 rounded-bl-[100px] hidden lg:block"></div>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Pendaftaran Dibuka
                </div>
                <h2 className="text-4xl md:text-6xl font-extrabold text-blue-950 mb-6 leading-tight">
                  Ayo Mudik Aman & Nyaman Ke <span className="text-blue-600">Kampung Halaman</span>
                </h2>
                <p className="text-slate-600 text-lg mb-8 max-w-xl mx-auto lg:mx-0">
                  Program Mudik Gratis Pemerintah Provinsi Sulawesi Tengah Tahun {realStats.eventYear}. Prioritas untuk masyarakat kurang mampu, mahasiswa, dan pekerja sektor informal.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/register" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group">
                    Daftar Sekarang
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/cek-status" className="bg-white text-blue-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-blue-600 transition-all flex items-center justify-center gap-2">
                    Cek Status
                  </Link>
                </div>
              </motion.div>
            </div>
            <div className="flex-1 w-full max-w-2xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-amber-500/20 rounded-3xl blur-2xl -z-10"></div>
                <div className="bg-white p-4 rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                  <div className="aspect-video bg-slate-200 rounded-2xl relative overflow-hidden">
                    <Image
                      src="/hero-mudik.png"
                      alt="Mudik Gratis Sulteng 2026"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white text-left">
                      <p className="font-bold text-xl font-display">Layanan Mudik Gratis</p>
                      <p className="text-sm opacity-80">Rute Seluruh Kabupaten di Sulawesi Tengah</p>
                    </div>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 hidden md:block">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <CheckCircle2 className="text-green-600 w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Terverifikasi</p>
                      <p className="text-xl font-bold text-blue-950">{realStats.totalVerified.toLocaleString('id-ID')}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Quick View */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-default">
                <div className={`p-4 rounded-xl ${stat.color.replace('text', 'bg')}/10`}>
                  <stat.icon className={`${stat.color} w-8 h-8`} />
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-blue-950">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Sections */}
      <section id="tata-cara" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Cara Pendaftaran</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Ikuti langkah-langkah mudah berikut untuk mendapatkan kursi mudik gratis Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Buat Akun', desc: 'Lengkapi data diri anda dan unggah KTP anda', icon: Smartphone },
              { title: 'Verifikasi Data', desc: 'Petugas Dishub akan memvalidasi kelengkapan berkas Anda.', icon: ShieldCheck },
              { title: 'Terima Tiket', desc: 'Jika disetujui, Anda akan menerima kode barcode.', icon: Smartphone },
              { title: 'Berangkat', desc: 'Datang ke titik kumpul sesuai jadwal dengan bukti tiket anda.', icon: Bus }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-500 transition-all shadow-sm hover:shadow-xl relative z-10 flex flex-col items-center text-center h-full">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-blue-200">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-blue-950 text-xl mb-3">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 left-[calc(100%-20px)] w-full h-[2px] bg-slate-200 -z-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      {/* Registration CTA Section */}
      <section id="daftar" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black text-blue-950 mb-6">Siap untuk Mudik Gratis?</h2>
            <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto">Kuota terbatas! Segera daftarkan diri Anda dan keluarga untuk mendapatkan tiket mudik gratis tahun ini.</p>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-xl shadow-blue-200 hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              Daftar Sekarang
              <Bus className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tracking / CTA */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">"Berani Mudik, Berani Pulang dengan Selamat"</h2>
            <p className="text-blue-100 text-lg mb-12">Segera daftar dan amankan kuota Anda sebelum kehabisan. Program ini 100% Gratis tanpa dipungut biaya apapun.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-3">
                <Calendar className="text-amber-400" />
                <span>Pendaftaran: {formatDate(realStats.registrationStart)} - {formatDate(realStats.registrationEnd)}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-amber-400" />
                <span>Keberangkatan: {formatDate(realStats.departureDate)}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-amber-400" />
                <span>Lokasi: Kantor Dishub Sulteng</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-8">
            <Bus className="text-blue-500 w-8 h-8" />
            <h2 className="text-white font-bold text-2xl">BERANI MUDIK</h2>
          </div>
          <p className="mb-4">© {realStats.eventYear} Dinas Perhubungan Provinsi Sulawesi Tengah</p>
          <p className="text-sm">Gedung Kantor Dishub, Jl. R.A Kartini No. 35, Palu, Sulawesi Tengah</p>
          <div className="mt-8 pt-8 border-t border-slate-900">
            <p className="text-xs">Dibuat dengan dedikasi untuk melayani masyarakat Sulawesi Tengah.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
