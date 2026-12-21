import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileSpreadsheet, ShieldCheck } from 'lucide-react';

const LIVE_FEED = [
  { inv: 'INV-2026-089', client: 'PT Maju Bersama', val: 'Rp 34.200.000', bank: 'BCA VA' },
  { inv: 'INV-2026-090', client: 'CV Karya Indah', val: 'Rp 19.500.000', bank: 'Mandiri Kopra' },
  { inv: 'INV-2026-091', client: 'Studio Rupa', val: 'Rp 12.800.000', bank: 'QRIS B2B' },
];

export default function HomePage() {
  const [feedIdx, setFeedIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFeedIdx((i) => (i + 1) % LIVE_FEED.length), 2800);
    return () => clearInterval(id);
  }, []);

  const currentFeed = LIVE_FEED[feedIdx];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#059669] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
            </span>
            Terhubung dengan BCA, Mandiri, BRI, & VA Instan
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-[#0F172A] sm:text-5xl lg:text-6xl">
            Tagihan cair <em className="italic text-[#059669]">lebih cepat</em>. Pembukuan rapi otomatis.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Kirim invoice B2B bermaterai digital, jadwalkan pengingat WhatsApp yang sopan, dan
            cocokkan mutasi bank secara otomatis tanpa input manual.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              to="/demo"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] active:scale-[0.98] transition-all"
            >
              Coba Konsol Arus Kas
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/harga"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] active:scale-[0.98] transition-all"
            >
              Hitung ROI Tim Keuangan
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="stripe-card rounded-2xl p-6">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="text-xs font-medium text-[#475569]">Arus Kas Bersih (Bulan Ini)</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
                  Rp 482.500.000
                </p>
              </div>
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 font-mono text-xs font-semibold text-[#059669]">
                +18.4%
              </span>
            </div>

            <svg viewBox="0 0 320 110" className="mt-5 w-full h-28" aria-label="Grafik arus kas bulanan">
              <defs>
                <linearGradient id="emeraldFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7 }}
                d="M0,90 L45,76 L90,80 L135,58 L180,62 L225,40 L270,32 L312,18 L312,110 L0,110 Z"
                fill="url(#emeraldFill)"
              />
              <motion.path
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeDasharray="420"
                initial={{ strokeDashoffset: 420 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                d="M0,90 L45,76 L90,80 L135,58 L180,62 L225,40 L270,32 L312,18"
              />
              <circle cx="312" cy="18" r="4.5" fill="#059669" className="animate-pulse" />
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-4 text-xs">
              <div className="flex items-center gap-2 text-[#475569]">
                <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                <span>42 Invoice Lunas</span>
              </div>
              <div className="flex items-center gap-2 text-[#475569]">
                <FileSpreadsheet className="h-4 w-4 text-[#0F172A]" />
                <span>e-Faktur PPN Siap</span>
              </div>
            </div>
          </div>

          <div className="stripe-card rounded-xl px-4 py-3 overflow-hidden">
              <motion.div
                key={currentFeed.inv}
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#059669]" />
                  <span className="font-mono font-semibold text-[#0F172A] truncate">
                    {currentFeed.inv}
                  </span>
                  <span className="text-[#475569] truncate">{currentFeed.client}</span>
                </div>
                <span className="shrink-0 font-mono font-semibold text-[#059669]">
                  {currentFeed.val}
                </span>
              </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-3">
        {[
          { val: 'Rp1,2T+', label: 'Transaksi Diproses', sub: 'Terverifikasi rekonsiliasi bank' },
          { val: '3,4 Hari', label: 'Lebih Cepat Dibayar', sub: 'Dengan pengingat WA otomatis' },
          { val: '4.800+', label: 'Bisnis Aktif', sub: 'Agensi, distributor, & SaaS B2B' },
        ].map((m, idx) => (
          <motion.div
            key={m.label}
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            whileHover={{ y: -3 }}
            className="stripe-card rounded-xl p-6"
          >
            <div className="font-mono text-3xl font-semibold tabular-nums text-[#0F172A]">{m.val}</div>
            <div className="mt-2 text-sm font-semibold text-[#0F172A]">{m.label}</div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#475569]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
              {m.sub}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
