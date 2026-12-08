-- Jalankan seluruh SQL ini di Supabase > SQL Editor > New query.
-- Buat user admin terlebih dahulu di Authentication > Users > Add user.
-- Setelah admin dibuat, matikan public sign-ups di Authentication > Settings.

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text,
  category text not null,
  cover_url text,
  description text,
  review text,
  affiliate_url text not null,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.books enable row level security;

drop policy if exists "Public can read published books" on public.books;
create policy "Public can read published books"
on public.books for select
to anon, authenticated
using (published = true);

drop policy if exists "Authenticated admins can read all books" on public.books;
create policy "Authenticated admins can read all books"
on public.books for select
to authenticated
using (true);

drop policy if exists "Authenticated admins can insert books" on public.books;
create policy "Authenticated admins can insert books"
on public.books for insert
to authenticated
with check (true);

drop policy if exists "Authenticated admins can update books" on public.books;
create policy "Authenticated admins can update books"
on public.books for update
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated admins can delete books" on public.books;
create policy "Authenticated admins can delete books"
on public.books for delete
to authenticated
using (true);

-- Bucket cover publik: pengunjung perlu membaca gambar, hanya user login yang boleh upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('book-covers', 'book-covers', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Public can view book covers" on storage.objects;
create policy "Public can view book covers"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'book-covers');

drop policy if exists "Authenticated users can upload book covers" on storage.objects;
create policy "Authenticated users can upload book covers"
on storage.objects for insert
to authenticated
with check (bucket_id = 'book-covers');

drop policy if exists "Authenticated users can update book covers" on storage.objects;
create policy "Authenticated users can update book covers"
on storage.objects for update
to authenticated
using (bucket_id = 'book-covers')
with check (bucket_id = 'book-covers');

drop policy if exists "Authenticated users can delete book covers" on storage.objects;
create policy "Authenticated users can delete book covers"
on storage.objects for delete
to authenticated
using (bucket_id = 'book-covers');
