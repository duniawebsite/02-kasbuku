import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function HargaPage() {
  const [invoiceCount, setInvoiceCount] = useState(120);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const hoursSaved = Math.round(invoiceCount * 0.25);
  const adminSavedIdr = hoursSaved * 85000;

  const formatRp = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  const tiers = [
    {
      name: 'UMKM',
      price: 'Rp 149.000',
      desc: 'Untuk bisnis rintisan hingga 50 invoice/bulan.',
      features: ['50 invoice/bulan', 'Pengingat WhatsApp & Email', 'Ekspor CSV & PDF'],
    },
    {
      name: 'Agensi / Pro',
      price: 'Rp 449.000',
      desc: 'Untuk agensi & konsultan dengan rekonsiliasi bank.',
      features: ['500 invoice/bulan', 'Rekonsiliasi mutasi BCA/Mandiri', 'Rekap PPN 11% otomatis'],
      featured: true,
    },
    {
      name: 'Korporasi',
      price: 'Kustom',
      desc: 'Multi-entitas, ERP webhook, dan e-Materai massal.',
      features: ['Invoice tanpa batas', 'Integrasi SAP / Accurate / Jurnal', 'Dedicated SLA 99.99%'],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#059669]">
          Harga & Kalkulator ROI
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#0F172A]">
          Hitung efisiensi tim keuangan Anda.
        </h1>
      </div>

      <div className="mt-8 stripe-card rounded-2xl p-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <label htmlFor="inv-slider" className="text-sm font-semibold text-[#0F172A]">
                Jumlah Invoice per Bulan
              </label>
              <span className="font-mono text-lg font-bold tabular-nums text-[#059669]">
                {invoiceCount} invoice
              </span>
            </div>
            <input
              id="inv-slider"
              type="range"
              min={10}
              max={500}
              step={10}
              value={invoiceCount}
              onChange={(e) => setInvoiceCount(Number(e.target.value))}
              className="mt-4 w-full accent-[#059669] cursor-pointer"
            />
            <div className="mt-2 flex justify-between font-mono text-xs text-[#475569]">
              <span>10</span>
              <span>250</span>
              <span>500</span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-4">
              <div className="text-xs text-[#475569]">Jam Kerja Dihemat/Bln</div>
              <motion.div
                key={hoursSaved}
                initial={{ opacity: 0.5, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A]"
              >
                {hoursSaved} Jam
              </motion.div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#ECFDF5] p-4">
              <div className="text-xs text-[#047857]">Estimasi Biaya Admin Dihemat</div>
              <motion.div
                key={adminSavedIdr}
                initial={{ opacity: 0.5, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-1 font-mono text-lg font-bold tabular-nums text-[#059669]"
              >
                {formatRp(adminSavedIdr)}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <motion.div
            key={t.name}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className={`stripe-card flex flex-col justify-between rounded-2xl p-6 ${
              t.featured ? 'ring-2 ring-[#059669]' : ''
            }`}
          >
            <div>
              <h2 className="font-serif text-2xl text-[#0F172A]">{t.name}</h2>
              <p className="mt-1.5 text-sm text-[#475569]">{t.desc}</p>
              <div className="mt-5 font-mono text-2xl font-bold tabular-nums text-[#0F172A]">
                {t.price}
                {t.price !== 'Kustom' && <span className="text-xs font-normal text-[#475569]">/bln</span>}
              </div>
              <ul className="mt-5 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#0F172A]">
                    <Check className="h-4 w-4 text-[#059669]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTier(t.name)}
              className={`mt-7 min-h-[44px] w-full rounded-lg py-2.5 text-sm font-semibold active:scale-[0.98] transition-all ${
                t.featured
                  ? 'bg-[#059669] text-white hover:bg-[#047857]'
                  : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
            >
              {selectedTier === t.name ? `Paket ${t.name} Dipilih ✓` : `Pilih ${t.name}`}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
