// Belum tersambung ke Supabase: selama supabaseUrl & supabaseAnonKey kosong, undangan berjalan dalam mode pratinjau
// (ucapan baru hanya tampil di perangkat tamu itu sendiri).
// demo: true menampilkan ucapan contoh (dummy) supaya buku tamu tidak kosong.
// Untuk klien: buat project Supabase, jalankan supabase/schema.sql di SQL Editor,
// isi URL & publishable key dari Project Settings → API, lalu set demo: false.
window.WEDDING_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  eventISO: '2027-06-12T08:00:00+07:00',
  demo: true
};
