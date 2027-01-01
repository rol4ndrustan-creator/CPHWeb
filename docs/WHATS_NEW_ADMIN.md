# Panduan Kabar Terbaru (What's New)

Halaman: `/id/whats-new/`, `/en/whats-new/`, `/zh-cn/whats-new/`. Halaman admin: `/admin/`.

## Untuk admin: membuat kabar
1. Buka halaman admin, tempel kode akses, klik **Masuk**.
2. Klik **Buat kabar baru**. Pilih foto (maksimal 8), jenis kabar, tanggal dan lokasi.
3. Isi judul, ringkasan dan cerita. Tombol **Isi kerangka** memberi susunan siap pakai.
4. English dan 中文 boleh kosong. Pengunjung bahasa itu melihat teks Indonesia.
5. Cek pratinjau, centang kotak pemeriksaan, klik **Terbitkan**. Biasanya tampil dalam 2 sampai 3 menit.
6. Klik **Salin teks** untuk status WhatsApp atau Instagram.

**Simpan sebagai draf** menyimpan tanpa menampilkan di situs. Orang lain dengan kode akses bisa membuka draf itu, memeriksanya, lalu menerbitkannya. Repo ini terbuka untuk umum, jadi draf pun bisa dilihat orang yang mencarinya di GitHub. Jangan tulis hal rahasia.

Jangan muat: harga, klaim penghematan tanpa sumber, data pelanggan tanpa izin, foto orang tanpa izin.

## Untuk pemilik: membuat kode akses (sekali)
Hanya pemilik akun GitHub `rol4ndrustan-creator` yang bisa membuatnya.
1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Repository access: **Only select repositories** → `CPHWeb`.
3. Permissions → Repository permissions → **Contents: Read and write**. Jangan tambah izin lain.
4. Beri masa berlaku, misalnya 90 hari. Kirim kode ke admin secara pribadi.

Kode ini bisa mengubah isi repo `CPHWeb`, bukan hanya kabar. Berikan hanya ke orang yang dipercaya. Kalau admin berganti atau kode bocor, hapus kodenya di halaman yang sama. Perubahan admin tercatat atas nama pemilik kode, jadi pakai satu kode per orang supaya mudah dicabut.

## Teknis
- Setiap kabar = folder `news/<slug>/` di branch `claude/cph-v2` (`post.json` dan foto). Satu simpan = satu commit, yang memicu workflow Pages. Kode situs tetap commit di `DEPLOY_SOURCE`.
- Build membaca `NEWS_DIR` (`src/lib/news.js`). Kabar yang rusak dilewati dengan peringatan; situs tetap terbit.
- `tools/deploy/pages.yml` adalah salinan workflow yang mendukung ini. Versi yang berjalan ada di `claude/cph-v2`.
- Kode: `src/admin/`, `src/pages/news.js`, `src/assets/js/newsfmt.js`. Laporan lapangan (`data/content/field.json`) ikut tampil di daftar dan membuka halaman layanan.
- Artikel (jenis Panduan dan Info industri) bisa punya `links`, `sources` dan `ask` di `post.json`. Halaman admin tidak menampilkannya, tetapi tetap menyimpannya saat kabar diubah.
- Tabel di cerita: tulis tiap baris sebagai `| kolom 1 | kolom 2 |`. Baris pertama menjadi judul tabel.
- Foto dari luar CPH harus berlisensi bebas dan punya `credit` di `post.json` (`by` pembuat, `u` halaman asal, `l` lisensi, `lu` alamat lisensi). Keterangan itu tampil di bawah foto dan tetap tersimpan saat kabar diubah.
