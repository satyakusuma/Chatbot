import { CompetencyUnit } from "./types";

export const APP_TITLE = "Panduan Sertifikasi AI Engineer";
export const APP_SUBTITLE = "LSP Sertifa Teknologi Informasi Indonesia";

export const COMPETENCY_UNITS: CompetencyUnit[] = [
  { code: "J.62AIN00.002.1", title: "Menentukan Sasaran Teknis Solusi AI", description: "Mengidentifikasi permasalahan, sasaran bisnis, dan menyusun kriteria kesuksesan proyek AI." },
  { code: "J.62AIN00.004.1", title: "Membuat Rencana Proyek Solusi AI", description: "Menyusun rencana detail, mitigasi risiko, dan estimasi biaya proyek." },
  { code: "J.62DMI00.015.1", title: "Melakukan Proses Review Pemodelan", description: "Menilai kesesuaian dan kualitas proses pemodelan serta tindak lanjutnya." },
  { code: "J.62DMI00.020.1", title: "Melakukan Review Proyek Data Science", description: "Mendokumentasikan umpan balik, analisis, dan menyusun rekomendasi." },
  { code: "J.62AIN00.015.1", title: "Memasang Solusi Artificial Intelligence", description: "Menyiapkan komponen arsitektur dan prosedur instalasi solusi AI." },
  { code: "J.62AIN00.017.1", title: "Merawat Solusi Artificial Intelligence", description: "Melakukan monitoring dan perawatan komponen arsitektur solusi AI." },
  { code: "J.62PDP00.011.1", title: "Menerapkan Program Kerja PDP", description: "Implementasi kebijakan, prosedur, dan teknologi Perlindungan Data Pribadi." },
  { code: "J.62DMI00.021.1", title: "Membuat Laporan Akhir Proyek Data Science", description: "Merencanakan dan menyusun laporan akhir proyek data science." }
];

export const KNOWLEDGE_BASE = `
INFORMASI UMUM:
LSP Sertifa Teknologi Informasi Indonesia menyediakan sertifikasi kompetensi untuk Okupasi Insinyur Kecerdasan Artificial (AI Engineer).
Sertifikasi ini mengacu pada SKKNI, standar internasional, atau standar khusus.

LATAR BELAKANG:
Sertifikasi profesi adalah pengakuan kompetensi sesuai standar kerja. Kompeten berarti memiliki kemampuan dan kewenangan melakukan pekerjaan yang didasari pengetahuan, keterampilan, dan sikap. Uji kompetensi dilakukan di Tempat Uji Kompetensi (TUK) oleh asesor berlisensi BNSP.

PERSYARATAN DASAR PEMOHON:
1. Pendidikan minimal SMK/SMA.
2. Memiliki sertifikat pelatihan di bidang data pipeline atau AI; ATAU
3. Memiliki pengalaman kerja minimal 1 tahun di bidang data pipeline dan AI.

HAK PEMOHON:
1. Penjelasan proses sertifikasi.
2. Hak bertanya.
3. Jaminan kerahasiaan.
4. Hak banding.
5. Memperoleh sertifikat jika kompeten.

KEWAJIBAN PEMEGANG SERTIFIKAT:
1. Tidak menyalahgunakan sertifikat.
2. Memelihara kompetensi.
3. Memberikan informasi terbaru dan benar.
4. Mentaati aturan penggunaan.

PERSYARATAN SERTIFIKASI (DOKUMEN):
1. Copy KTP.
2. Pas foto 3x4 (3 lembar).
3. Copy Ijazah Terakhir.
4. Copy sertifikat pelatihan bidang data pipeline dan AI.
5. Bukti surat pengalaman kerja minimal 1 tahun di bidang data pipeline dan AI.

PROSES SERTIFIKASI:
1. Mengajukan permohonan melalui TUK.
2. LSP menginformasikan persyaratan dan biaya.
3. Calon peserta melengkapi formulir APL-01 dan APL-02 (asesmen mandiri).
4. Peserta disetujui jika bukti memadai.
5. Penentuan waktu dan tempat uji oleh asesor dan peserta.
6. Pelaksanaan uji kompetensi.
7. Rekomendasi keputusan: Kompeten (K) atau Belum Kompeten (BK).
8. Penerbitan sertifikat bagi yang kompeten di semua unit.

RINCIAN UNIT KOMPETENSI (8 UNIT):

1. J.62AIN00.002.1 - Menentukan Sasaran Teknis Solusi Artificial Intelligence (AI)
   - Mengidentifikasi permasalahan dan sasaran bisnis (latar belakang, tujuan, poin sasaran, dokumen penilaian awal).
   - Menyusun kriteria kesuksesan (metrik kesuksesan, pemilihan kriteria sesuai objektif bisnis).

2. J.62AIN00.004.1 - Membuat Rencana Proyek Solusi Artificial Intelligence
   - Menyusun rencana detail pelaksanaan (arsitektur teknis, penilaian awal tools, dokumen proposal).
   - Mencari risiko dan alternatif (identifikasi risiko, rencana mitigasi).
   - Mengidentifikasi komponen dan besaran biaya (proposal anggaran).

3. J.62DMI00.015.1 - Melakukan Proses Review Pemodelan
   - Menilai kesesuaian proses pemodelan (pemeriksaan tahapan, tindak lanjut pengujian).
   - Menilai kualitas proses pemodelan (berdasarkan rencana, dokumentasi hasil penilaian).

4. J.62DMI00.020.1 - Melakukan Review Proyek Data Science
   - Mendokumentasikan umpan balik semua pihak.
   - Menganalisis umpan balik pengguna (sesuai tujuan bisnis).
   - Menyusun rekomendasi (dokumentasi kekurangan, saran perbaikan).

5. J.62AIN00.015.1 - Memasang Solusi Artificial Intelligence
   - Menyiapkan komponen arsitektur lengkap (pengujian sistem, kebutuhan instalasi).
   - Menyusun prosedur instalasi (pembuatan prosedur, dokumentasi, sosialisasi ke stakeholders).
   - Melakukan instalasi keseluruhan komponen.

6. J.62AIN00.017.1 - Merawat Solusi Artificial Intelligence
   - Menyiapkan perawatan solusi (monitoring sistem, kebutuhan perawatan).
   - Melakukan perawatan solusi (sesuai prosedur, dokumentasi aktivitas).

7. J.62PDP00.011.1 - Menerapkan Program Kerja Perlindungan Data Pribadi (PDP)
   - Mengimplementasikan kebijakan PDP (prinsip, lingkup tujuan, jenis data, mekanisme pemrosesan).
   - Mengimplementasikan kebijakan data terkait PDP.
   - Mengimplementasikan prosedur pemrosesan Data Pribadi.
   - Mengimplementasikan ketentuan pengungkapan kepada pihak lain.
   - Mengimplementasikan teknologi terkait PDP.

8. J.62DMI00.021.1 - Membuat Laporan Akhir Proyek Data Science
   - Merencanakan penyusunan laporan (sistematika standar, identifikasi material).
   - Menyusun laporan akhir (merangkum material, menyusun dokumen).
`;
