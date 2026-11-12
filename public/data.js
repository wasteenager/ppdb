const DATA = {
  sekolah: "PAUD Mutiara Bunda 2",
  tahunAjaran: "2027/2028",
  gelombang: "Gelombang 1 (1 Okt – 30 Nov 2026)",
  kuota: 60,
  uangPangkal: 1500000,
  spp: 350000,

  // FUNNEL PENDAFTARAN: [nama tahap, jumlah orang, keterangan]
  // Urutannya harus dari tahap awal ke akhir. Konversi & yield dihitung otomatis.
  funnel: [
    ["Pengunjung website", 380, "Membuka halaman informasi PPDB"],
    ["Mengisi formulir", 78, "Mengirim formulir pendaftaran online"],
    ["Observasi / wawancara", 63, "Sudah datang observasi bersama orang tua"],
    ["Diterima", 52, "Lolos seleksi dan mendapat kursi"],
    ["Daftar ulang", 44, "Membayar uang pangkal, resmi jadi murid"]
  ],

  // [nama status, jumlah]
  status: [
    ["Diterima", 52],
    ["Daftar tunggu", 8],
    ["Menunggu observasi", 6],
    ["Berkas belum lengkap", 9],
    ["Mengundurkan diri", 3]
  ],

  kelas: [
    { n: "Kelompok Bermain", usia: "2–3 tahun", kuota: 15, isi: 12 },
    { n: "TK A", usia: "4–5 tahun", kuota: 25, isi: 21 },
    { n: "TK B", usia: "5–6 tahun", kuota: 20, isi: 19 }
  ],

  berkas: [
    ["Akta kelahiran", 74],
    ["Kartu Keluarga", 76],
    ["Pas foto 3x4", 70],
    ["KTP orang tua", 72],
    ["Buku KIA / surat imunisasi", 61]
  ],

  gender: [["Laki-laki", 37], ["Perempuan", 41]],

  usia: [
    ["2–3 th", 15],
    ["4 th", 28],
    ["5 th", 27],
    ["6 th", 8]
  ],

  wilayah: [
    ["Kp. Melati", 30],
    ["Kp. Mawar", 22],
    ["Perumahan Griya Asri", 12],
    ["Kp. Cempaka", 9],
    ["Luar wilayah", 5]
  ],

  info: [
    ["Rekomendasi orang tua", 31],
    ["Instagram sekolah", 17],
    ["Grup WhatsApp warga", 12],
    ["Spanduk depan sekolah", 11],
    ["Google Maps", 7]
  ],

  // [tanggal, kegiatan, jam]
  jadwal: [
    ["Sen, 9 Nov", "Observasi calon murid TK B", "08.30"],
    ["Rab, 11 Nov", "Observasi calon murid TK A", "08.30"],
    ["Sab, 14 Nov", "Pertemuan orang tua calon murid", "09.00"],
    ["Sen, 30 Nov", "Penutupan gelombang 1", "15.00"]
  ],

  // daftar calon murid sekarang dibaca dari database (butuh login)
  pendaftar: []
};