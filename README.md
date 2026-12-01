# Virgio Celluler — Kasir & Transaksi Konter

Aplikasi kasir dan pencatatan transaksi untuk konter pulsa **Virgio Celluler**.
Mencatat penjualan pulsa, voucher, kuota, token listrik, tagihan/PPOB,
e-wallet, transfer, tarik tunai, dan aksesoris — lengkap dengan hitungan
arus kas, struk, dan rekap harian.

> Dibangun untuk dipakai sehari-hari di konter: cepat dibuka di HP,
> bisa dipasang sebagai aplikasi (PWA), dan bisa dibuat APK Android.

## ✨ Fitur Utama

### Kasir Harian

- Input transaksi baru dari katalog produk atau dengan harga custom.
- Kategori transaksi: pulsa, voucher, kuota tembak, token listrik,
  tagihan (PPOB), e-wallet, transfer, tarik tunai, aksesoris, dan lainnya.
- Pembayaran: tunai, QRIS, dan transfer bank — lengkap dengan uang
  yang diterima pelanggan dan kembalian.
- Hitungan otomatis per transaksi:
  - **Keuntungan** = (harga jual − harga modal) + biaya admin
  - **Saldo kas** = modal awal + total pemasukan − total pengeluaran
- Edit dan hapus transaksi hari ini, lengkap dengan nomor struk
  (contoh: `VC-20261013-0001`).
- Transaksi berkelompok / keranjang belanja (multi-item) dalam satu struk.

### Katalog Barang

- 30 produk bawaan: voucher Telkomsel, Tri, Axis, dan lainnya, dengan
  harga modal, harga jual, biaya admin, stok, dan kode/SKU.
- Provider yang sudah tersedia antara lain Telkomsel, XL, Tri,
  Indosat, Axis, Smartfren, PLN, DANA, OVO, GoPay, ShopeePay, BPJS,
  PDAM, dan Telkom.
- Tambah, edit, dan nonaktifkan produk; peringatan stok menipis.

### Buku Kas & Arsip Harian

- Statistik hari ini: modal awal, pemasukan, pengeluaran, saldo akhir,
  total keuntungan, dan jumlah transaksi.
- **Tutup buku otomatis setiap jam 23:00**, atau manual lewat tombol
  Tutup Kasir.
- Setiap hari yang ditutup tersimpan sebagai arsip dan bisa dibuka
  kembali di tab Arsip.

### Analitik Penjualan

- Grafik tren arus kas, produk terlaris, dan ringkasan penjualan
  berdasarkan periode dari data arsip.

### Kalkulator Kasir Manual

- Hitung cepat harga, kembalian, dan total belanja tanpa membuat
  transaksi — hasilnya bisa langsung diteruskan jadi transaksi baru.

### Struk & Ekspor

- Struk thermal **58mm / 80mm**, siap cetak lewat browser,
  Web Bluetooth, atau aplikasi RawBT.
- Ekspor transaksi dan arsip ke **Excel (.xlsx)** dan **CSV**.

### PWA & Android

- Bisa dipasang di layar utama HP sebagai aplikasi (PWA, mode
  `standalone`, orientasi portrait).
- Tersedia workflow GitHub Actions untuk membangun **APK Android
  (debug)** lewat Capacitor — lihat [Membuat APK](#membuat-apk-android).

## 🛠️ Teknologi

| Bagian | Teknologi |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Grafik | Recharts |
| Ikon | Lucide React |
| Ekspor data | SheetJS (xlsx) |
| PWA | vite-plugin-pwa |
| Android | Capacitor 7 |
| Penyimpanan data | LocalStorage (offline, tanpa server) |

## 📁 Struktur Proyek

```text
mini-projek/
├── src/
│   ├── App.tsx                  # Halaman utama & logika kasir
│   ├── main.tsx                 # Entry point React
│   ├── index.css                # Style global (Tailwind)
│   ├── types/index.ts           # Tipe Product, Transaction, DailyArchive
│   ├── data/defaultProducts.ts  # 30 produk bawaan
│   ├── hooks/usePWAInstall.ts   # Logika instalasi PWA
│   ├── utils/
│   │   ├── storage.ts           # Simpan/baca data di LocalStorage
│   │   ├── excelExport.ts       # Ekspor Excel & CSV
│   │   ├── thermalPrinter.ts    # Cetak struk thermal / Bluetooth
│   │   ├── formatters.ts        # Format rupiah & tanggal
│   │   └── productSearch.ts     # Pencarian produk
│   └── components/
│       ├── Header.tsx           # Header, tab navigasi, tutup kasir
│       ├── StatsCards.tsx       # Kartu saldo, pemasukan, pengeluaran, untung
│       ├── TransactionList.tsx  # Daftar transaksi hari ini
│       ├── NewTransactionModal.tsx
│       ├── EditTransactionModal.tsx
│       ├── ReceiptModal.tsx     # Tampilan struk
│       ├── ThermalPrintReceipt.tsx
│       ├── CatalogManager.tsx   # Kelola katalog barang
│       ├── DailyArchiveView.tsx # Arsip & tutup buku harian
│       ├── SalesAnalyticsTab.tsx
│       ├── ManualCalculator.tsx
│       ├── CloseDayModal.tsx
│       ├── StoreSettingsModal.tsx
│       └── PWAInstallButton.tsx
├── public/                      # Ikon PWA & aset
├── .github/workflows/build-apk.yml
├── index.html
├── vite.config.ts
└── package.json
```

## 🚀 Cara Menjalankan

### Prasyarat

- Node.js 22 (sesuai workflow build APK)
- npm

### Jalankan di lokal

```bash
git clone https://github.com/Virgioarwa/mini-projek.git
cd mini-projek
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

### Perintah lain

```bash
npm run build    # Build untuk production (output: dist/)
npm run preview  # Pratinjau hasil build
npm run lint     # Periksa TypeScript (tsc --noEmit)
```

## 📦 Membuat APK Android

APK dibuat otomatis oleh GitHub Actions (`.github/workflows/build-apk.yml`)
dan diterbitkan ke **GitHub Releases**, jadi bisa diunduh siapa saja
tanpa perlu login GitHub:

1. Buka halaman **Releases** repositori ini, atau langsung ke
   [rilis terbaru](https://github.com/Virgioarwa/mini-projek/releases/latest).
2. Unduh file `virgio-celluler.apk` dari rilis terbaru.

Untuk membuat build baru:

1. Buka tab **Actions** di repositori ini.
2. Pilih workflow **Build APK**.
3. Klik **Run workflow** (workflow juga berjalan otomatis setiap push
   ke `main` / `master`).
4. Setelah selesai, APK terbaru muncul sebagai Release baru
   (`apk-build-<nomor-build>`). Sebagai cadangan, APK yang sama juga
   tersimpan sebagai artifact **virgio-celluler-debug-apk** di halaman
   run workflow tersebut — artifact ini hanya bisa diunduh setelah
   login GitHub dan kedaluwarsa setelah 90 hari.

Detail aplikasi Android:

- App ID: `id.virgiocelluler.pos`
- Nama aplikasi: Virgio Celluler
- Jenis build: debug (untuk pemakaian sendiri / pengujian)

## 💾 Penyimpanan Data

Semua data tersimpan **lokal di browser** (LocalStorage) — aplikasi
berjalan penuh secara offline dan tidak membutuhkan server atau akun.

| Data | Kunci LocalStorage |
| --- | --- |
| Produk | `virgio_celluler_products` |
| Transaksi aktif | `virgio_celluler_active_transactions` |
| Arsip harian | `virgio_celluler_daily_archives` |
| Pengaturan toko | `virgio_celluler_settings` |
| Sesi kasir | `virgio_celluler_active_session` |

Pengaturan bawaan toko: modal kas awal **Rp500.000**, jam tutup otomatis
**23:00**, dan lebar struk **58mm** — semuanya bisa diubah di menu
Pengaturan Toko.

> ⚠️ Karena data hanya tersimpan di perangkat yang dipakai, biasakan
> mengekspor arsip ke Excel/CSV secara berkala sebagai cadangan.
> Menghapus data browser akan menghapus data kasir di perangkat itu.

## 🗺️ Rencana Pengembangan

- [ ] Cadangan & sinkronisasi data antar-perangkat
- [ ] Mode multi-kasir / multi-pengguna
- [ ] Laporan bulanan dan perbandingan antar-periode
- [ ] Cetak struk otomatis setelah transaksi selesai

## 📄 Lisensi

Proyek pribadi untuk operasional Konter Virgio Celluler.
