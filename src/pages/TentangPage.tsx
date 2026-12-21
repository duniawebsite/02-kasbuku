import { motion } from 'framer-motion';
import { Lock, ShieldCheck } from 'lucide-react';

const REVIEWS = [
  {
    initials: 'AR',
    name: 'Andi Rahardjo',
    role: 'Direktur Keuangan, PT Sinar Logistik',
    quote: 'Rata-rata pembayaran klien kami turun dari 19 hari menjadi 6 hari sejak memakai pengingat WhatsApp otomatis KasBuku.',
  },
  {
    initials: 'DP',
    name: 'Dina Pratiwi',
    role: 'Founder, Studio Aksara',
    quote: 'Tidak perlu lagi buka mutasi BCA satu per satu setiap sore. Semua invoice langsung berstatus lunas otomatis.',
  },
  {
    initials: 'BH',
    name: 'Budi Hartono',
    role: 'Head of Ops, NusaCloud',
    quote: 'Ekspor rekap PPN 11% menghemat 2 hari penuh kerja tim akuntansi kami setiap akhir bulan.',
  },
];

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#059669]">
          Kepercayaan & Kepatuhan
        </span>
        <h1 className="mt-2 font-serif text-4xl text-[#0F172A]">
          Dibangun dengan standar keamanan setara perbankan.
        </h1>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="stripe-card rounded-2xl p-6"
          >
            <p className="text-sm leading-relaxed text-[#475569]">"{r.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A] font-mono text-xs font-semibold text-white">
                {r.initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">{r.name}</div>
                <div className="text-xs text-[#475569]">{r.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="stripe-card rounded-2xl p-6">
          <Lock className="h-5 w-5 text-[#059669]" />
          <h2 className="mt-3 font-serif text-2xl text-[#0F172A]">Enkripsi TLS 1.3 & AES-256</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Seluruh dokumen invoice, NPWP, dan token mutasi read-only dienkripsi end-to-end dengan rotasi kunci otomatis.
          </p>
        </div>
        <div className="stripe-card rounded-2xl p-6">
          <ShieldCheck className="h-5 w-5 text-[#059669]" />
          <h2 className="mt-3 font-serif text-2xl text-[#0F172A]">Audit Trail & Kepatuhan Lokal</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Setiap perubahan status tagihan tercatat permanen dengan stempel waktu dan siap diaudit sesuai standar akuntansi Indonesia.
          </p>
        </div>
      </div>
    </div>
  );
}
