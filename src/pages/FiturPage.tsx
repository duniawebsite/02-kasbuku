import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Mail, CheckCircle2, Send } from 'lucide-react';

const MUTATIONS = [
  { bank: 'BCA Corporate', ref: 'TRF/20261202/0041', amount: 'Rp 18.750.000', inv: 'INV-2026-082', match: 'Cocok 100%' },
  { bank: 'Mandiri Kopra', ref: 'VA/8810294102', amount: 'Rp 12.900.000', inv: 'INV-2026-084', match: 'Cocok 100%' },
  { bank: 'BRI Bisnis', ref: 'RTGS/992014', amount: 'Rp 42.500.000', inv: 'INV-2026-081', match: 'Menunggu Kliring' },
];

export default function FiturPage() {
  const [waSent, setWaSent] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#059669]">
          Otomasi & Rekonsiliasi
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#0F172A]">
          Penagihan sopan & pencocokan mutasi bank instan.
        </h1>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <motion.div whileHover={{ y: -3 }} className="stripe-card rounded-2xl p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
              <MessageSquare className="h-4 w-4 text-[#059669]" />
              Preview Notifikasi WhatsApp Otomatis
            </div>
            <button
              type="button"
              onClick={() => setWaSent(true)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md bg-[#059669] px-3 py-1 text-xs font-semibold text-white hover:bg-[#047857] active:scale-[0.97]"
            >
              <Send className="h-3 w-3" />
              {waSent ? 'Terkirim ✓' : 'Tes Kirim WA'}
            </button>
          </div>
          <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-4 text-sm leading-relaxed text-[#0F172A]">
            <p className="font-mono text-[11px] text-[#475569] mb-2">Dikirim otomatis H-2 sebelum jatuh tempo</p>
            Halo Tim Keuangan <strong>PT Sinar Karya Mandiri</strong>,<br />
            Mengingatkan invoice <strong>INV-2026-081</strong> senilai <strong>Rp 42.500.000</strong> akan jatuh tempo dalam 2 hari. Pembayaran dapat langsung dilakukan melalui Virtual Account BCA terlampir.
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -3 }} className="stripe-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <Mail className="h-4 w-4 text-[#059669]" />
            Lampiran Email PDF + e-Materai
          </div>
          <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-4 text-sm text-[#475569]">
            <div className="font-semibold text-[#0F172A]">Subjek: [Tagihan Resmi] INV-2026-081 — KasBuku</div>
            <p className="mt-2">
              Dilengkapi tautan kwitansi PDF terenkripsi, QR verifikasi faktur pajak, dan tombol konfirmasi transfer 1-klik.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 stripe-card rounded-2xl p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-2xl text-[#0F172A]">Pencocokan Instan Mutasi Rekening</h2>
          <span className="font-mono text-[10px] text-[#475569] sm:hidden">↔ GESER</span>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-xs uppercase text-[#475569]">
                <th className="pb-3">Bank</th>
                <th className="pb-3">Referensi Mutasi</th>
                <th className="pb-3">Nominal</th>
                <th className="pb-3">Invoice</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {MUTATIONS.map((m) => (
                <tr key={m.ref} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 font-medium text-[#0F172A]">{m.bank}</td>
                  <td className="py-3.5 font-mono text-xs text-[#475569]">{m.ref}</td>
                  <td className="py-3.5 font-mono tabular-nums font-medium">{m.amount}</td>
                  <td className="py-3.5 font-mono text-xs text-[#0F172A]">{m.inv}</td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {m.match}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
