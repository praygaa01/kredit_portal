import React, { useState, useMemo } from "react";
import {
  Car, FileText, CheckCircle2, XCircle, Clock, Upload, Send,
  Wallet, User, ClipboardList, Building2, ChevronRight, ChevronLeft,
  ShieldCheck, FileSignature, PlusCircle, ArrowRight
} from "lucide-react";

const INK = "#16213E";
const INK_SOFT = "#2C3A63";
const GOLD = "#B5872E";
const GOLD_LIGHT = "#F4E7C9";
const PAPER = "#EEF0EA";
const TEAL = "#2F6E68";
const CORAL = "#B3492F";
const LINE = "#D8D6CB";

const STATUS_META = {
  draft: { label: "Draf", color: "#6B7280", bg: "#F1F1EE" },
  submitted: { label: "Menunggu Approval", color: "#8A6A16", bg: "#FBF1D9" },
  rejected: { label: "Ditolak", color: CORAL, bg: "#FBEAE4" },
  approved: { label: "Disetujui", color: TEAL, bg: "#E5F0EE" },
  dokumen_generated: { label: "Dokumen Diproses", color: INK, bg: "#E9EAF1" },
  menunggu_ttd: { label: "Menunggu TTD Digital", color: GOLD, bg: GOLD_LIGHT },
  ttd_selesai: { label: "TTD Selesai", color: TEAL, bg: "#E5F0EE" },
  dana_cair: { label: "Dana Cair", color: "#1F6E3C", bg: "#E4F1E7" },
};

const emptyForm = {
  namaKonsumen: "", nik: "", statusKawin: "Belum Menikah",
  merk: "", model: "", tipe: "", warna: "", hargaKendaraan: "",
  dealer: "", asuransi: "Ya", dp: "", lamaKredit: "12",
  ktp: false, buktiBayar: false, formAplikasi: false, kk: false,
};

let idCounter = 4;
const seedApps = [
  {
    id: 1, namaKonsumen: "Sri Wulandari", nik: "3271xxxxxxxx0012", statusKawin: "Menikah",
    merk: "Honda", model: "Vario 160", tipe: "CBS-ISS", warna: "Hitam Doff",
    hargaKendaraan: "24500000", dealer: "Dealer Cipta Motor", asuransi: "Ya",
    dp: "3500000", lamaKredit: "24", status: "menunggu_ttd", marketing: "Andi Pratama",
    catatanApproval: "Data lengkap, DP sesuai kebijakan.",
  },
  {
    id: 2, namaKonsumen: "Budi Santoso", nik: "3271xxxxxxxx0044", statusKawin: "Belum Menikah",
    merk: "Yamaha", model: "NMAX", tipe: "Turbo", warna: "Merah",
    hargaKendaraan: "31000000", dealer: "Dealer Sinar Jaya", asuransi: "Tidak",
    dp: "5000000", lamaKredit: "18", status: "submitted", marketing: "Rina Dewi",
    catatanApproval: "",
  },
  {
    id: 3, namaKonsumen: "Fajar Nugroho", nik: "3271xxxxxxxx0091", statusKawin: "Menikah",
    merk: "Honda", model: "PCX 160", tipe: "ABS", warna: "Putih",
    hargaKendaraan: "33500000", dealer: "Dealer Cipta Motor", asuransi: "Ya",
    dp: "4000000", lamaKredit: "30", status: "dana_cair", marketing: "Andi Pratama",
    catatanApproval: "Disetujui, profil risiko rendah.",
  },
];

function fmtRp(v) {
  const n = Number(v || 0);
  return "Rp " + n.toLocaleString("id-ID");
}

function Badge({ status }) {
  const m = STATUS_META[status];
  return (
    <span style={{
      display: "inline-block", fontSize: 12, fontWeight: 600,
      color: m.color, background: m.bg, padding: "4px 10px",
      borderRadius: 4, letterSpacing: 0.2,
    }}>{m.label}</span>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <span style={{ display: "block", fontSize: 12.5, color: INK_SOFT, marginBottom: 5, fontWeight: 600 }}>
        {label}
      </span>
      {children}
    </label>
  );
}

const inputStyle = {
  width: "100%", padding: "9px 11px", borderRadius: 4,
  border: `1px solid ${LINE}`, fontSize: 14, fontFamily: "Inter, sans-serif",
  color: INK, background: "#FFFFFF", boxSizing: "border-box",
};

function Stat({ label, value, accent }) {
  return (
    <div style={{ flex: 1, minWidth: 120, padding: "14px 16px", background: "#FFFFFF", border: `1px solid ${LINE}` }}>
      <div style={{ fontSize: 22, fontFamily: "Fraunces, serif", fontWeight: 600, color: accent || INK }}>{value}</div>
      <div style={{ fontSize: 12, color: "#7A7A72", marginTop: 2 }}>{label}</div>
    </div>
  );
}

export default function PortalKredit() {
  const [role, setRole] = useState("overview");
  const [apps, setApps] = useState(seedApps);
  const [form, setForm] = useState(emptyForm);
  const [selectedId, setSelectedId] = useState(null);
  const [rejectNote, setRejectNote] = useState({});
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const counts = useMemo(() => {
    const c = {};
    Object.keys(STATUS_META).forEach(k => c[k] = 0);
    apps.forEach(a => c[a.status] = (c[a.status] || 0) + 1);
    return c;
  }, [apps]);

  function submitPengajuan() {
    if (!form.namaKonsumen || !form.nik || !form.merk || !form.hargaKendaraan) {
      showToast("Lengkapi data konsumen dan kendaraan terlebih dahulu.");
      return;
    }
    if (!(form.ktp && form.buktiBayar && form.formAplikasi && form.kk)) {
      showToast("Semua dokumen wajib ditandai sudah diupload.");
      return;
    }
    idCounter += 1;
    const newApp = { ...form, id: idCounter, status: "submitted", marketing: "Marketing (Anda)", catatanApproval: "" };
    setApps(prev => [newApp, ...prev]);
    setForm(emptyForm);
    showToast("Pengajuan terkirim ke Atasan Marketing.");
    setRole("overview");
  }

  function approve(id) {
    setApps(prev => prev.map(a => a.id === id ? { ...a, status: "approved", catatanApproval: "Disetujui oleh Atasan Marketing." } : a));
    showToast("Pengajuan disetujui.");
  }

  function reject(id) {
    const note = rejectNote[id] || "Data tidak memenuhi kebijakan kredit.";
    setApps(prev => prev.map(a => a.id === id ? { ...a, status: "rejected", catatanApproval: note } : a));
    showToast("Pengajuan ditolak.");
  }

  function advance(id, nextStatus, msg) {
    setApps(prev => prev.map(a => a.id === id ? { ...a, status: nextStatus } : a));
    showToast(msg);
  }

  const NAV = [
    { key: "overview", label: "Ringkasan", icon: ClipboardList },
    { key: "marketing", label: "Marketing", icon: User },
    { key: "atasan", label: "Atasan Marketing", icon: ShieldCheck },
    { key: "backoffice", label: "Admin Backoffice", icon: Building2 },
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: PAPER, minHeight: 640, color: INK }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600&family=Inter:wght@400;500;600&display=swap');
        button { font-family: Inter, sans-serif; cursor: pointer; }
        .navbtn:hover { background: rgba(255,255,255,0.08) !important; }
        .rowcard:hover { border-color: ${GOLD} !important; }
      `}</style>

      <div style={{ background: INK, color: "#F2F0E9", padding: "22px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Car size={26} color={GOLD} />
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 21, fontWeight: 600 }}>
              PT. JKL — Portal Digital Pengajuan Kredit Kendaraan
            </div>
            <div style={{ fontSize: 12.5, color: "#B8BBC7", marginTop: 2 }}>
              Data konsumen, dokumen, approval, dan pencairan dalam satu alur digital
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 18, flexWrap: "wrap" }}>
          {NAV.map(n => {
            const Icon = n.icon;
            const active = role === n.key;
            return (
              <button key={n.key} className="navbtn" onClick={() => setRole(n.key)} style={{
                display: "flex", alignItems: "center", gap: 7, padding: "8px 14px",
                background: active ? GOLD : "transparent", color: active ? INK : "#E7E5DA",
                border: active ? "none" : "1px solid rgba(255,255,255,0.18)",
                borderRadius: 3, fontSize: 13.5, fontWeight: 600,
              }}>
                <Icon size={15} /> {n.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "26px 32px 40px" }}>

        {role === "overview" && (
          <div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <Stat label="Menunggu approval" value={counts.submitted} accent="#8A6A16" />
              <Stat label="Disetujui" value={counts.approved} accent={TEAL} />
              <Stat label="Menunggu TTD digital" value={counts.menunggu_ttd} accent={GOLD} />
              <Stat label="Dana cair" value={counts.dana_cair} accent="#1F6E3C" />
              <Stat label="Ditolak" value={counts.rejected} accent={CORAL} />
            </div>

            <div style={{ fontFamily: "Fraunces, serif", fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
              Alur pengajuan yang sudah terdigitalisasi
            </div>
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 10, marginBottom: 26 }}>
              {[
                ["1", "Input data & dokumen", User],
                ["2", "Submit pengajuan", Send],
                ["3", "Approval atasan", ShieldCheck],
                ["4", "Generate dokumen", FileText],
                ["5", "TTD digital", FileSignature],
                ["6", "Pencairan dana", Wallet],
              ].map(([n, label, Icon], i, arr) => (
                <React.Fragment key={n}>
                  <div style={{ minWidth: 128, background: "#FFFFFF", border: `1px solid ${LINE}`, padding: "12px 12px", textAlign: "center" }}>
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: GOLD_LIGHT, color: "#7A5A17", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px", fontWeight: 700, fontSize: 13 }}>{n}</div>
                    <Icon size={16} style={{ marginBottom: 6 }} />
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{label}</div>
                  </div>
                  {i < arr.length - 1 && <ChevronRight size={16} style={{ alignSelf: "center", color: "#B7B5A8", flexShrink: 0 }} />}
                </React.Fragment>
              ))}
            </div>

            <div style={{ fontFamily: "Fraunces, serif", fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
              Daftar pengajuan
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {apps.map(a => (
                <div key={a.id} className="rowcard" style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  background: "#FFFFFF", border: `1px solid ${LINE}`, padding: "12px 16px",
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{a.namaKonsumen} <span style={{ color: "#8C8A7E", fontWeight: 400 }}>— {a.merk} {a.model}</span></div>
                    <div style={{ fontSize: 12.5, color: "#8C8A7E", marginTop: 2 }}>Marketing: {a.marketing} · {fmtRp(a.hargaKendaraan)}</div>
                  </div>
                  <Badge status={a.status} />
                </div>
              ))}
            </div>
          </div>
        )}

        {role === "marketing" && (
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 420px", background: "#FFFFFF", border: `1px solid ${LINE}`, padding: 22 }}>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
                Pengajuan kredit baru
              </div>
              <div style={{ fontSize: 12.5, color: "#8C8A7E", marginBottom: 18 }}>
                Isi data konsumen, kendaraan, dan pinjaman. Tidak perlu fotokopi atau print dokumen.
              </div>

              <div style={{ fontSize: 12.5, fontWeight: 700, color: GOLD, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.4 }}>Data konsumen</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
                <Field label="Nama konsumen">
                  <input style={inputStyle} value={form.namaKonsumen} onChange={e => setForm({ ...form, namaKonsumen: e.target.value })} placeholder="Nama lengkap sesuai KTP" />
                </Field>
                <Field label="NIK">
                  <input style={inputStyle} value={form.nik} onChange={e => setForm({ ...form, nik: e.target.value })} placeholder="16 digit NIK" />
                </Field>
                <Field label="Status perkawinan">
                  <select style={inputStyle} value={form.statusKawin} onChange={e => setForm({ ...form, statusKawin: e.target.value })}>
                    <option>Belum Menikah</option>
                    <option>Menikah</option>
                  </select>
                </Field>
                <Field label="Dealer">
                  <input style={inputStyle} value={form.dealer} onChange={e => setForm({ ...form, dealer: e.target.value })} placeholder="Nama dealer" />
                </Field>
              </div>

              <div style={{ fontSize: 12.5, fontWeight: 700, color: GOLD, margin: "10px 0 8px", textTransform: "uppercase", letterSpacing: 0.4 }}>Data kendaraan</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
                <Field label="Merk"><input style={inputStyle} value={form.merk} onChange={e => setForm({ ...form, merk: e.target.value })} placeholder="Honda, Yamaha, ..." /></Field>
                <Field label="Model"><input style={inputStyle} value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} /></Field>
                <Field label="Tipe"><input style={inputStyle} value={form.tipe} onChange={e => setForm({ ...form, tipe: e.target.value })} /></Field>
                <Field label="Warna"><input style={inputStyle} value={form.warna} onChange={e => setForm({ ...form, warna: e.target.value })} /></Field>
                <Field label="Harga kendaraan (Rp)"><input style={inputStyle} type="number" value={form.hargaKendaraan} onChange={e => setForm({ ...form, hargaKendaraan: e.target.value })} /></Field>
              </div>

              <div style={{ fontSize: 12.5, fontWeight: 700, color: GOLD, margin: "10px 0 8px", textTransform: "uppercase", letterSpacing: 0.4 }}>Data pinjaman</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
                <Field label="Asuransi">
                  <select style={inputStyle} value={form.asuransi} onChange={e => setForm({ ...form, asuransi: e.target.value })}>
                    <option>Ya</option><option>Tidak</option>
                  </select>
                </Field>
                <Field label="Down payment (Rp)"><input style={inputStyle} type="number" value={form.dp} onChange={e => setForm({ ...form, dp: e.target.value })} /></Field>
                <Field label="Lama kredit (bulan)">
                  <select style={inputStyle} value={form.lamaKredit} onChange={e => setForm({ ...form, lamaKredit: e.target.value })}>
                    {[12, 18, 24, 30, 36].map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </Field>
              </div>

              <div style={{ fontSize: 12.5, fontWeight: 700, color: GOLD, margin: "10px 0 8px", textTransform: "uppercase", letterSpacing: 0.4 }}>Dokumen digital</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 18 }}>
                {[["ktp", "KTP"], ["buktiBayar", "Bukti Bayar Tanda Jadi"], ["formAplikasi", "Form Aplikasi Pengajuan"], ["kk", "Kartu Keluarga"]].map(([key, label]) => (
                  <label key={key} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, padding: "8px 10px", background: form[key] ? "#F3F7EF" : "#FAFAF7", border: `1px solid ${form[key] ? "#B9D3A9" : LINE}` }}>
                    <input type="checkbox" checked={form[key]} onChange={e => setForm({ ...form, [key]: e.target.checked })} />
                    <Upload size={14} color={form[key] ? "#3B6D11" : "#8C8A7E"} /> {label}
                  </label>
                ))}
              </div>

              <button onClick={submitPengajuan} style={{
                display: "flex", alignItems: "center", gap: 8, padding: "11px 20px",
                background: INK, color: "#FFF", border: "none", fontWeight: 600, fontSize: 14,
              }}>
                <Send size={15} /> Kirim pengajuan ke Atasan Marketing
              </button>
            </div>

            <div style={{ flex: "1 1 260px" }}>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: 15, fontWeight: 600, marginBottom: 10 }}>Pengajuan Anda</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {apps.filter(a => a.marketing.includes("Anda") || a.marketing === "Andi Pratama" || a.marketing === "Rina Dewi").map(a => (
                  <div key={a.id} style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, padding: "10px 14px" }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{a.namaKonsumen}</div>
                    <div style={{ fontSize: 12, color: "#8C8A7E", margin: "3px 0 8px" }}>{a.merk} {a.model}</div>
                    <Badge status={a.status} />
                    {a.catatanApproval && <div style={{ fontSize: 12, color: "#7A7A72", marginTop: 8 }}>{a.catatanApproval}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {role === "atasan" && (
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
              Antrean approval
            </div>
            <div style={{ fontSize: 12.5, color: "#8C8A7E", marginBottom: 18 }}>
              Review data dan dokumen digital, lalu setujui atau tolak langsung dari sini.
            </div>
            {apps.filter(a => a.status === "submitted").length === 0 && (
              <div style={{ fontSize: 13.5, color: "#8C8A7E", padding: "16px 0" }}>Tidak ada pengajuan yang menunggu approval saat ini.</div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {apps.filter(a => a.status === "submitted").map(a => (
                <div key={a.id} style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{a.namaKonsumen} · {a.nik}</div>
                      <div style={{ fontSize: 13, color: "#5C5B54", marginTop: 4 }}>
                        {a.merk} {a.model} {a.tipe} — {fmtRp(a.hargaKendaraan)} · DP {fmtRp(a.dp)} · {a.lamaKredit} bulan · Asuransi: {a.asuransi}
                      </div>
                      <div style={{ fontSize: 12.5, color: "#8C8A7E", marginTop: 4 }}>Diajukan oleh {a.marketing} · Dealer: {a.dealer}</div>
                    </div>
                    <Badge status={a.status} />
                  </div>
                  <textarea
                    placeholder="Catatan approval (opsional)"
                    value={rejectNote[a.id] || ""}
                    onChange={e => setRejectNote({ ...rejectNote, [a.id]: e.target.value })}
                    style={{ ...inputStyle, marginTop: 12, minHeight: 50, resize: "vertical" }}
                  />
                  <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                    <button onClick={() => approve(a.id)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: TEAL, color: "#FFF", border: "none", fontWeight: 600, fontSize: 13.5 }}>
                      <CheckCircle2 size={15} /> Setujui
                    </button>
                    <button onClick={() => reject(a.id)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#FFF", color: CORAL, border: `1px solid ${CORAL}`, fontWeight: 600, fontSize: 13.5 }}>
                      <XCircle size={15} /> Tolak
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {role === "backoffice" && (
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
              Dokumen, tanda tangan digital, dan pencairan
            </div>
            <div style={{ fontSize: 12.5, color: "#8C8A7E", marginBottom: 18 }}>
              Setiap pengajuan yang disetujui diproses berurutan: buat dokumen, kirim untuk TTD digital, lalu cairkan dana.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {apps.filter(a => ["approved", "dokumen_generated", "menunggu_ttd", "ttd_selesai"].includes(a.status)).map(a => (
                <div key={a.id} style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, padding: 18, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{a.namaKonsumen} <span style={{ fontWeight: 400, color: "#8C8A7E" }}>— {a.merk} {a.model}</span></div>
                    <div style={{ marginTop: 6 }}><Badge status={a.status} /></div>
                  </div>
                  <div>
                    {a.status === "approved" && (
                      <button onClick={() => advance(a.id, "dokumen_generated", "Dokumen Kontrak & PO berhasil dibuat otomatis dari template.")} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", background: INK, color: "#FFF", border: "none", fontWeight: 600, fontSize: 13.5 }}>
                        <FileText size={15} /> Buat Dokumen Kontrak & PO
                      </button>
                    )}
                    {a.status === "dokumen_generated" && (
                      <button onClick={() => advance(a.id, "menunggu_ttd", "Tautan tanda tangan digital terkirim ke konsumen dan marketing.")} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", background: GOLD, color: INK, border: "none", fontWeight: 600, fontSize: 13.5 }}>
                        <Send size={15} /> Kirim untuk TTD Digital
                      </button>
                    )}
                    {a.status === "menunggu_ttd" && (
                      <button onClick={() => advance(a.id, "ttd_selesai", "Tanda tangan digital konsumen dan marketing terkonfirmasi.")} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", background: TEAL, color: "#FFF", border: "none", fontWeight: 600, fontSize: 13.5 }}>
                        <FileSignature size={15} /> Tandai TTD Selesai
                      </button>
                    )}
                    {a.status === "ttd_selesai" && (
                      <button onClick={() => advance(a.id, "dana_cair", "Dana berhasil dicairkan ke rekening dealer.")} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", background: "#1F6E3C", color: "#FFF", border: "none", fontWeight: 600, fontSize: 13.5 }}>
                        <Wallet size={15} /> Cairkan Dana
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {apps.filter(a => ["approved", "dokumen_generated", "menunggu_ttd", "ttd_selesai"].includes(a.status)).length === 0 && (
                <div style={{ fontSize: 13.5, color: "#8C8A7E", padding: "16px 0" }}>Tidak ada pengajuan yang perlu diproses saat ini.</div>
              )}
            </div>

            <div style={{ fontFamily: "Fraunces, serif", fontSize: 15, fontWeight: 600, margin: "26px 0 10px" }}>Dana sudah cair</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {apps.filter(a => a.status === "dana_cair").map(a => (
                <div key={a.id} style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, padding: "12px 16px", display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 13.5 }}>{a.namaKonsumen} — {a.merk} {a.model}</div>
                  <Badge status={a.status} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div style={{
          position: "sticky", bottom: 16, marginLeft: 32, display: "inline-block",
          background: INK, color: "#FFF", padding: "10px 18px", fontSize: 13.5,
          borderRadius: 3, boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        }}>{toast}</div>
      )}
    </div>
  );
}
