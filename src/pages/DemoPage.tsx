import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BellRing, CheckCircle2 } from 'lucide-react';

type Tab = 'arus' | 'invoice' | 'ppn';

interface InvoiceItem {
  id: string;
  client: string;
  amount: number;
  due: string;
  status: 'Lunas' | 'Tertunda' | 'Pengingat Terkirim';
}

const INITIAL_INVOICES: InvoiceItem[] = [
  { id: 'INV-2026-081', client: 'PT Sinar Karya Mandiri', amount: 42500000, due: 'Jatuh tempo 2 hari lagi', status: 'Tertunda' },
  { id: 'INV-2026-082', client: 'CV Ruang Digital', amount: 18750000, due: 'Lunas 28 Nov', status: 'Lunas' },
  { id: 'INV-2026-083', client: 'PT Logistik Nusantara', amount: 64000000, due: 'Telat 3 hari', status: 'Tertunda' },
  { id: 'INV-2026-084', client: 'Studio Aksara Kreatif', amount: 12900000, due: 'Lunas 01 Des', status: 'Lunas' },
];

export default function DemoPage() {
  const [tab, setTab] = useState<Tab>('invoice');
  const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);
  const [toast, setToast] = useState<string | null>(null);

  const sendReminder = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: 'Pengingat Terkirim' } : inv))
    );
    setToast(`Pengingat WhatsApp & Email untuk ${id} berhasil dikirim!`);
    setTimeout(() => setToast(null), 2600);
  };

  const formatRp = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#059669]">
          Konsol Interaktif
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#0F172A]">
          Cashflow & Invoice Console
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Uji perpindahan tab laporan dan kirim pengingat tagihan tertunda secara langsung.
        </p>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#059669]/30 bg-[#ECFDF5] px-4 py-2.5 text-xs font-semibold text-[#047857]"
          >
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 stripe-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-xs text-[#475569]">app.kasbuku.id/console</span>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#E2E8F0] bg-white p-1">
            {[
              { id: 'arus' as const, label: 'Ringkasan Arus Kas' },
              { id: 'invoice' as const, label: 'Daftar Invoice' },
              { id: 'ppn' as const, label: 'Pajak PPN' },
            ].map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="kasbuku-console-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-[#0F172A]"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {tab === 'invoice' && (
              <motion.div
                key="invoice"
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.18 }}
              >
                <div className="mb-2 flex justify-end font-mono text-[10px] text-[#475569] sm:hidden">
                  ↔ GESER TABEL
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-xs uppercase text-[#475569]">
                        <th className="pb-3 pr-4 font-medium whitespace-nowrap">No. Invoice</th>
                        <th className="pb-3 pr-4 font-medium">Klien</th>
                        <th className="pb-3 pr-4 font-medium whitespace-nowrap">Nominal</th>
                        <th className="pb-3 pr-4 font-medium">Status</th>
                        <th className="pb-3 text-right font-medium">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-[#FAF9F6] transition-colors">
                          <td className="py-4 pr-4 font-mono text-xs font-semibold text-[#0F172A] whitespace-nowrap">{inv.id}</td>
                          <td className="py-4 pr-4">
                            <div className="font-medium text-[#0F172A]">{inv.client}</div>
                            <div className="text-xs text-[#475569]">{inv.due}</div>
                          </td>
                          <td className="py-4 pr-4 font-mono tabular-nums font-medium text-[#0F172A] whitespace-nowrap">
                            {formatRp(inv.amount)}
                          </td>
                          <td className="py-4 pr-4 whitespace-nowrap">
                            <motion.span
                              key={inv.status}
                              initial={{ scale: 0.9, opacity: 0.6 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                                inv.status === 'Lunas'
                                  ? 'bg-[#ECFDF5] text-[#059669]'
                                  : inv.status === 'Pengingat Terkirim'
                                  ? 'bg-sky-50 text-sky-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {inv.status}
                            </motion.span>
                          </td>
                          <td className="py-4 text-right">
                            {inv.status === 'Tertunda' ? (
                              <button
                                type="button"
                                onClick={() => sendReminder(inv.id)}
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] active:scale-[0.97] transition-all"
                              >
                                <BellRing className="h-3.5 w-3.5" />
                                Kirim Pengingat
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-[#059669]">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {inv.status === 'Lunas' ? 'Selesai' : 'WA Terkirim'}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {tab === 'arus' && (
              <motion.div
                key="arus"
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.18 }}
                className="grid gap-4 sm:grid-cols-3"
              >
                {[
                  { label: 'Pemasukan Diterima', val: 'Rp 316.500.000', tone: 'text-[#059669]' },
                  { label: 'Piutang Berjalan', val: 'Rp 106.500.000', tone: 'text-amber-700' },
                  { label: 'Proyeksi Saldo Akhir', val: 'Rp 423.000.000', tone: 'text-[#0F172A]' },
                ].map((c) => (
                  <div key={c.label} className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-5">
                    <p className="text-xs font-medium text-[#475569]">{c.label}</p>
                    <p className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${c.tone}`}>{c.val}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'ppn' && (
              <motion.div
                key="ppn"
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0F172A]">Rekap PPN Keluaran (11%) — Masa Pajak Nov</span>
                  <span className="rounded bg-[#ECFDF5] px-2.5 py-1 font-mono text-xs font-semibold text-[#059669]">
                    Siap Lapor e-Faktur
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 font-mono text-xs">
                  <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
                    <div className="text-[#475569]">DPP Terkumpul</div>
                    <div className="mt-1 text-lg font-semibold text-[#0F172A] tabular-nums">Rp 138.150.000</div>
                  </div>
                  <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
                    <div className="text-[#475569]">PPN 11% Otomatis</div>
                    <div className="mt-1 text-lg font-semibold text-[#059669] tabular-nums">Rp 15.196.500</div>
                  </div>
                </div>
              </motion.div>
            )}
        </div>
      </div>
    </div>
  );
}
