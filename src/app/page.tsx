'use client';

import React, { useState, useEffect } from 'react';
import { getLandingStats } from '@/actions/landing-stats';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bus,
  MapPin,
  Users,
  ChevronRight,
  CheckCircle2,
  Calendar,
  Clock,
  ShieldCheck,
  Smartphone,
  Info,
  Ship,
  ArrowRight,
  Phone,
  Mail,
  Facebook,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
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
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const formatDate = (date: Date | null) => {
    if (!date) return '-';
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-blue-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header / Nav */}
      <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg py-3 border-b border-blue-100' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-amber-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative flex items-center gap-3 bg-white px-3 py-1.5 rounded-lg border border-blue-50">
                <img src="/logo-sulteng.png" alt="Logo" className="h-8 w-auto" />
                <div className="h-8 w-px bg-slate-200" />
                <img src="/logo-dishub.png" alt="Logo" className="h-8 w-auto" />
              </div>
            </div>
            <div className="hidden lg:block">
              <h1 className="font-black text-blue-900 text-lg leading-tight tracking-tighter uppercase">
                BERANI MUDIK <span className="text-amber-500">{realStats.eventYear}</span>
              </h1>
              <p className="text-[9px] uppercase font-bold text-blue-600/70 tracking-[0.2em]">Dinas Perhubungan Prov. Sulteng</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Beranda', 'Kategori', 'Tata Cara', 'Cek Status'].map((item) => (
              <a
                key={item}
                href={item === 'Cek Status' ? '/cek-status' : `#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-bold text-blue-700 hover:text-blue-500 transition-all hover:-translate-y-0.5"
              >
                {item}
              </a>
            ))}
            <Link
              href="/register"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-xl shadow-blue-900/10 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2"
            >
              Daftar Sekarang <ArrowRight size={16} />
            </Link>
          </div>

          <button className="md:hidden bg-blue-100 p-2 rounded-lg text-blue-900">
            <Users size={20} />
          </button>
        </div>
      </nav>

      {/* Hero Section - Single Pimpinan Photo */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/50 via-transparent to-transparent -z-10" />

        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col items-center">
            {/* Leadership Photo Section - Tinted Blue */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-5xl mx-auto mb-12"
            >
              <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(30,58,138,0.15)] group">
                {/* Nuansa Biru Filter */}
                <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay z-10 pointer-events-none" />
                <img
                  src="/pimpinan.jpeg"
                  alt="Pimpinan Provinsi Sulawesi Tengah"
                  className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-[1.02] contrast-[1.05] brightness-[1.05] hue-rotate-[-5deg]"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[32px]" />
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
            </motion.div>

            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-6 max-w-4xl relative"
            >
              <div className="inline-block px-6 py-2 bg-amber-500 text-white rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl mb-4">
                Mudik Aman, Berbagi Harapan
              </div>

              <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter text-blue-950 leading-[0.85] mb-2">
                BERANI <span className="block text-amber-500 not-italic tracking-normal mt-2">MUDIK GRATIS</span>
              </h2>
              <p className="text-lg md:text-2xl font-bold text-blue-800/60 uppercase tracking-widest">
                Liburan Hari Raya Tahun <span className="text-blue-600">{realStats.eventYear}</span>
              </p>

              {/* Stats Badge - Interactive */}
              <div className="absolute -right-4 md:-right-20 -bottom-10 md:-bottom-20 w-32 h-32 md:w-44 md:h-44 bg-blue-900 rounded-full flex flex-col items-center justify-center text-white border-8 border-white shadow-2xl rotate-12 animate-bounce-slow z-20">
                <p className="text-[10px] uppercase font-bold opacity-60 mb-1">Total Kuota</p>
                <p className="text-2xl md:text-4xl font-black leading-none">{realStats.totalQuota.toLocaleString('id-ID')}</p>
                <p className="text-[9px] uppercase font-bold text-amber-500 mt-1 tracking-widest">Kursi Tersedia</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section - Darat & Laut */}
      <section id="kategori" className="py-24 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16 space-y-4">
            <h3 className="text-3xl md:text-5xl font-black text-blue-950 uppercase tracking-tight">Kategori Angkutan</h3>
            <p className="text-blue-600/70 font-medium text-lg italic">"Pilih jalur perjalanan terbaik untuk kepulangan Anda"</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Angkutan Darat */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-[48px] overflow-hidden shadow-2xl shadow-blue-900/5 border border-blue-50 flex flex-col h-full group"
            >
              <div className="h-72 relative overflow-hidden">
                <img
                  src="/hero-mudik.png"
                  alt="Angkutan Darat Bus"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
                    <Bus size={32} className="text-white" />
                  </div>
                  <div className="text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">Pusat Pendaftaran</p>
                    <h4 className="text-3xl font-black tracking-tight">ANGKUTAN DARAT</h4>
                  </div>
                </div>
              </div>

              <div className="p-10 space-y-8 flex-1">
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-blue-50/50 border border-blue-100/50">
                    <Calendar className="text-blue-600 mt-1 shrink-0" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Periode Pendaftaran</p>
                      <p className="text-base font-extrabold text-blue-900">02 s/d 11 Maret 2026</p>
                      <p className="text-[10px] text-blue-400 font-bold mt-1">Sistem Pendaftaran Online 24 Jam</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-amber-50/50 border border-amber-100/50">
                    <Clock className="text-amber-600 mt-1 shrink-0" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-amber-700 uppercase tracking-widest mb-1">Pemberangkatan</p>
                      <p className="text-base font-extrabold text-amber-900">16 Maret 2026</p>
                      <p className="text-[10px] text-amber-600 font-bold mt-1">Titik: Kantor Dishub Prov. Sulteng</p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/register"
                  className="block w-full text-center bg-blue-900 hover:bg-blue-950 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-900/10 transition-all uppercase tracking-[0.15em] text-sm active:scale-95"
                >
                  Daftar Jalur Darat
                </Link>
              </div>
            </motion.div>

            {/* Angkutan Laut */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white rounded-[48px] overflow-hidden shadow-2xl shadow-blue-900/5 border border-blue-50 flex flex-col h-full group"
            >
              <div className="h-72 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544498527-3df72f782c5e?q=80&w=2000&auto=format&fit=crop"
                  alt="Sulteng Nambaso Ship"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-700 via-blue-900/20 to-transparent" />
                <div className="absolute bottom-8 left-8 flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
                    <Ship size={32} className="text-white" />
                  </div>
                  <div className="text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Lintas Kepulauan</p>
                    <h4 className="text-3xl font-black tracking-tight">ANGKUTAN LAUT</h4>
                  </div>
                </div>
                <div className="absolute top-6 right-6 px-4 py-1.5 bg-cyan-600 text-white text-[10px] font-black italic rounded-full shadow-lg">
                  #SULTENGNAMBASO
                </div>
              </div>

              <div className="p-10 space-y-8 flex-1">
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100/50">
                    <Calendar className="text-cyan-600 mt-1 shrink-0" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-cyan-700 uppercase tracking-widest mb-1">Periode Pendaftaran</p>
                      <p className="text-base font-extrabold text-cyan-900">19 Feb s/d 05 Maret 2026</p>
                      <p className="text-[10px] text-cyan-500 font-bold mt-1">Hanya Tersedia Pendaftaran Online</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-blue-50/50 border border-blue-100/50">
                    <Clock className="text-blue-600 mt-1 shrink-0" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest mb-1">Jadwal Berangkat</p>
                      <p className="text-base font-extrabold text-blue-900">14, 15, & 17 Maret 2026</p>
                      <p className="text-[10px] text-blue-500 font-bold mt-1">Tj. Perak · Semayang · Luwuk</p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/register"
                  className="block w-full text-center bg-blue-700 hover:bg-blue-800 text-white font-black py-5 rounded-2xl shadow-xl shadow-cyan-900/10 transition-all uppercase tracking-[0.15em] text-sm active:scale-95"
                >
                  Daftar Jalur Laut
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="tata-cara" className="py-24 bg-blue-950 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <span className="text-amber-500 text-xs font-black tracking-[0.4em] uppercase">Alur Sistem</span>
            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Tata Cara Daftar</h3>
            <div className="w-20 h-1.5 bg-blue-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              { title: 'Daftar Online', desc: 'Isi formulir melalui website resmi dengan data valid.', icon: Smartphone },
              { title: 'Persyaratan', desc: 'Unggah KTP/KK asli sesuai persyaratan sistem.', icon: ShieldCheck },
              { title: 'Verifikasi', desc: 'Petugas akan memvalidasi data Anda maksimal 1x24 jam.', icon: CheckCircle2 },
              { title: 'E-Ticket', desc: 'Unduh tiket digital Anda setelah status disetujui.', icon: Bus }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-blue-900/30 backdrop-blur-md p-8 rounded-[32px] border border-blue-800/50 hover:border-blue-400/30 transition-all group relative overflow-hidden h-full"
              >
                <div className="absolute -top-4 -right-4 text-8xl font-black text-blue-800/20 group-hover:text-amber-500/10 transition-colors">{i + 1}</div>
                <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl shadow-xl shadow-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10">
                  <step.icon size={28} />
                </div>
                <h4 className="text-xl font-black mb-3 text-white relative z-10 uppercase tracking-tight">{step.title}</h4>
                <p className="text-sm text-blue-100/60 leading-relaxed font-medium relative z-10">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-900/20 to-transparent -z-0" />
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl space-y-8">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block px-5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-black uppercase tracking-[0.3em] mb-4"
          >
            Layanan Publik Transparan
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-blue-950 uppercase leading-none tracking-tighter">
            Amankan Kursi Pulang <span className="text-amber-500 block mt-2">Penuh Kebahagiaan!</span>
          </h2>
          <p className="text-blue-900/60 text-lg md:text-xl font-medium max-w-2xl mx-auto italic">
            "Sistem pendaftaran online yang tertib, cepat, dan sepenuhnya gratis untuk masyarakat Sulawesi Tengah."
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Link
              href="/register"
              className="w-full sm:w-auto px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-3xl font-black text-xl shadow-[0_20px_40px_rgba(37,99,235,0.2)] transition-all hover:-translate-y-2 flex items-center justify-center gap-3 group"
            >
              DAFTAR SEKARANG <ArrowRight className="group-hover:translate-x-3 transition-transform" />
            </Link>
            <Link
              href="/cek-status"
              className="w-full sm:w-auto px-12 py-6 bg-white border-2 border-blue-100 text-blue-800 rounded-3xl font-black text-xl hover:border-blue-600 hover:bg-blue-50 transition-all font-bold"
            >
              CEK STATUS
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-12 border-t border-blue-900/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-900 rounded-2xl">
                  <Bus className="text-blue-400 w-8 h-8" />
                </div>
                <h2 className="font-black text-2xl tracking-tighter uppercase">Berani Mudik</h2>
              </div>
              <p className="text-blue-100/40 text-sm leading-relaxed font-medium">
                Mudik Gratis adalah program Pemerintah Provinsi Sulawesi Tengah untuk melayani masyarakat pulang kampung dengan aman dan nyaman tanpa biaya.
              </p>
              <div className="flex items-center gap-3">
                {[Facebook, Instagram, Mail, Phone].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 rounded-2xl bg-blue-900/50 flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-all cursor-pointer border border-blue-800/50">
                    <Icon size={20} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-black text-xs uppercase tracking-[0.3em] text-blue-500 mb-8">Navigasi</h5>
              <ul className="space-y-5 text-sm font-bold text-blue-100/40 uppercase tracking-widest">
                {['Tentang Program', 'Jalur Darat', 'Jalur Laut', 'Pusat Bantuan'].map(l => (
                  <li key={l} className="hover:text-blue-400 transition-colors cursor-pointer flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-800 rounded-full" /> {l}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-black text-xs uppercase tracking-[0.3em] text-blue-500 mb-8">Hubungi Kami</h5>
              <ul className="space-y-6 text-sm font-medium text-blue-100/60 leading-relaxed">
                <li className="flex items-start gap-4">
                  <MapPin size={22} className="text-blue-500 shrink-0 mt-1" />
                  <span>Jl. R.A Kartini No. 35, Palu, Sulawesi Tengah</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={20} className="text-blue-500 shrink-0" />
                  <span>sultengprovdishub@gmail.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-black text-xs uppercase tracking-[0.3em] text-blue-500 mb-8">Penyelenggara</h5>
              <div className="flex items-center gap-6 bg-blue-900/20 p-6 rounded-[32px] border border-blue-800/30">
                <img src="/logo-sulteng.png" alt="Prov" className="h-12 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all shadow-sm" />
                <div className="w-px h-10 bg-blue-800" />
                <img src="/logo-dishub.png" alt="Dishub" className="h-12 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all shadow-sm" />
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-blue-900/30 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-blue-900 uppercase tracking-[0.4em]">
            <p>© {realStats.eventYear} Dinas Perhubungan Provinsi Sulawesi Tengah</p>
            <p>Mudik Aman Berbagi Harapan</p>
          </div>
        </div>
      </footer>

      {/* Global Smooth Scroll Style */}
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(12deg); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
