-- Kebijakan akses untuk tabel komentar portofolio.
-- Jalankan di Supabase: SQL Editor. Cek dulu policy lama di Authentication > Policies,
-- lalu hapus yang terlalu longgar (terutama UPDATE / DELETE untuk anon).

alter table public.comments enable row level security;

-- Semua pengunjung boleh membaca komentar
create policy "comments_public_read"
  on public.comments for select
  to anon
  using (true);

-- Semua pengunjung boleh menambah komentar, dengan batas panjang
create policy "comments_public_insert"
  on public.comments for insert
  to anon
  with check (
    char_length(btrim(nama)) between 1 and 50
    and char_length(btrim(isi)) between 3 and 500
  );

-- Tanpa policy UPDATE / DELETE, pengunjung tidak bisa mengubah atau menghapus komentar.
