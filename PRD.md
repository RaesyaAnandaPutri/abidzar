# PRD — Undangan Digital Khitanan Abi

**Product:** Khitanan Abi  
**Document:** Product Requirements Document  
**Version:** 2.0  
**Status:** Ready for Development  
**Platform:** Responsive Web Application  
**Deployment:** Vercel

---

## 1. Project Overview

Khitanan Abi adalah website undangan digital untuk acara khitanan Abi.

Website mengusung konsep **Elegant Classic Islamic Invitation**, terinspirasi dari desain undangan islami modern dengan perpaduan warna ivory, champagne gold, ornamen arsitektur islami, serta tipografi klasik yang elegan.

Pengalaman website dibuat seperti undangan digital premium: dimulai dari halaman pembuka yang personal, kemudian dilanjutkan ke halaman utama yang berisi informasi lengkap acara.

Fokus utama adalah memberikan pengalaman undangan yang indah, informatif, mudah digunakan, dan optimal pada perangkat mobile.

## 2. Product Goals

- Menghadirkan undangan digital dengan tampilan elegan dan berkarakter.
- Menyampaikan informasi acara secara jelas.
- Memberikan pengalaman interaktif melalui animasi yang halus.
- Memudahkan tamu mengakses lokasi acara.
- Memungkinkan tamu mengirim doa dan ucapan.
- Menghasilkan website responsif dan ringan.
- Memungkinkan deployment dan hosting melalui Vercel.

## 3. Target Users

- Keluarga dan kerabat.
- Teman dan kenalan keluarga.
- Tamu undangan dari berbagai rentang usia.
- Pengguna smartphone sebagai target perangkat utama.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React | UI framework |
| Vite | Development server dan build tool |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| GSAP | Animation engine |
| GSAP ScrollTrigger | Scroll-based animation |
| Lucide React | Icons |
| Vercel | Hosting dan deployment |
| WhatsApp URL | Pengiriman doa dan ucapan |

Tidak membutuhkan backend untuk versi pertama.

Pengiriman doa dan ucapan menggunakan WhatsApp sebagai mekanisme fallback.

## 5. Design Direction

### 5.1 Design Concept

**Elegant Classic — Islamic Invitation**

Karakter visual:
- Elegant.
- Timeless.
- Warm.
- Refined.
- Islamic-inspired.
- Modern but not overly minimalistic.

Desain harus memberikan kesan undangan keluarga yang istimewa tanpa terlihat terlalu formal atau kuno.

Gunakan referensi gambar yang diberikan sebagai acuan utama komposisi dan visual.

Jangan menyalin seluruh desain secara mentah. Adaptasikan menjadi website modern yang lebih responsif dan memiliki pengalaman interaktif.

### 5.2 Color Palette

| Color | Hex | Usage |
|---|---|---|
| Ivory | `#F7F4EF` | Main background |
| Warm Beige | `#E5D4B8` | Secondary background |
| Champagne Gold | `#D6B96C` | Decorative accents |
| Warm Brown | `#B18A5A` | Highlight dan typography |
| Deep Brown | `#594737` | Main text |
| White | `#FFFFFF` | Cards dan contrast |

Gunakan gold sebagai aksen, bukan sebagai warna dominan pada seluruh elemen.

### 5.3 Typography

Rekomendasi:

- Heading: Cormorant Garamond atau Playfair Display.
- Body: DM Sans atau Lato.
- Decorative script: gunakan font script elegan secara terbatas untuk judul tertentu.

Typography harus memiliki hierarchy yang jelas.

Judul acara dapat menggunakan serif besar atau script yang elegan. Informasi penting tetap menggunakan font yang mudah dibaca.

### 5.4 Graphic Language

Elemen visual yang dapat digunakan:

- Islamic arch frames.
- Ornamen geometris islami.
- Hanging lantern illustrations.
- Subtle floral ornaments.
- Thin gold borders.
- Decorative dividers.
- Soft texture pada background.
- Foto Abi dalam ornamental frame.

Hindari:
- Maskot kartun.
- Ilustrasi bayi atau karakter anak.
- Dekorasi berlebihan.
- Warna neon.
- Rounded shapes yang terlalu dominan.
- Efek glassmorphism yang tidak sesuai konsep.

## 6. User Journey

### Stage 1 — Invitation Cover

Halaman pertama yang dilihat pengunjung.

Mengikuti komposisi referensi gambar.

Elemen yang ditampilkan:

1. Background ivory dengan tekstur lembut.
2. Ornamen lentera gantung.
3. Foto Abi dalam frame ornamental.
4. Teks pengantar seperti "Thanksgiving Invitation".
5. Judul utama "Khitanan".
6. Nama Abi.
7. Countdown acara.
8. Sapaan penerima undangan.
9. Tombol Open Invitation.

Tombol Open Invitation menjadi CTA utama.

Interaksi:
- Animasi entrance ketika halaman dibuka.
- Ornamen lentera memiliki gerakan subtle.
- Foto dan typography muncul dengan stagger animation.
- Countdown berjalan secara real-time.
- Tombol membuka halaman utama dengan transisi halus.
- Musik hanya dapat dimulai setelah interaksi pengguna.

Nama tamu dapat menggunakan query parameter pada URL, misalnya `?to=Nama%20Tamu`.

Jika tidak ada nama tamu, tampilkan sapaan umum.

### Stage 2 — Main Invitation

Setelah tombol Open Invitation ditekan, pengunjung diarahkan ke halaman utama undangan.

Halaman menggunakan konsep single-page scrollable website.

Urutan section:

1. Hero — Khitanan Abi.
2. Countdown.
3. Detail Acara.
4. Kenalan dengan Abi.
5. Lokasi Acara.
6. Kirim Doa dan Ucapan.
7. Footer.

Section Kenalan dengan Abi bersifat opsional dan tidak boleh menjadi syarat untuk mengakses informasi acara.

## 7. Functional Requirements

### 7.1 Invitation Cover

Fitur:
- Menampilkan identitas acara.
- Menampilkan foto Abi.
- Menampilkan nama Abi.
- Menampilkan countdown.
- Menampilkan nama tamu jika tersedia.
- Tombol Open Invitation.
- Background dekoratif.

Behavior:
- Tidak memerlukan login.
- Tidak mengharuskan pengguna mengunjungi profil Abi.
- Transisi menuju halaman utama harus smooth.
- Tidak melakukan autoplay musik sebelum interaksi pengguna.

### 7.2 Hero Section

Menampilkan:
- Nama acara.
- Nama Abi.
- Kalimat pengantar.
- Tanggal acara.
- Foto utama atau decorative artwork.

CTA dapat diarahkan ke bagian detail acara.

### 7.3 Countdown

Menampilkan:
- Days.
- Hours.
- Minutes.
- Seconds.

Requirements:
- Menggunakan tanggal acara dari configuration.
- Update setiap detik.
- Tidak menggunakan tanggal hardcoded di beberapa komponen.
- Menampilkan pesan ketika acara telah berlalu.
- Countdown dapat digunakan pada cover dan halaman utama.

### 7.4 Event Details

Menampilkan:
- Nama acara.
- Hari dan tanggal.
- Waktu mulai.
- Waktu selesai.
- Alamat lengkap.
- Informasi tambahan jika tersedia.

Gunakan layout card atau editorial section dengan border dan ornamen gold yang konsisten.

Semua informasi harus menggunakan data yang diberikan keluarga.

### 7.5 Kenalan dengan Abi

Section ini digunakan untuk memperkenalkan Abi secara singkat.

Konten opsional:
- Foto Abi.
- Perkenalan singkat.
- Hobi.
- Fun facts.
- Galeri foto.

Gunakan foto asli jika tersedia.

Jangan membuat informasi pribadi atau cerita yang tidak diberikan oleh keluarga.

### 7.6 Location

Menampilkan:
- Nama lokasi.
- Alamat lengkap.
- Google Maps link.
- Tombol Buka Google Maps.

Peta dapat menggunakan Google Maps embed jika sesuai.

Jangan membuat alamat atau koordinat fiktif.

### 7.7 Wishes and Greetings

Section terakhir sebelum footer.

Form terdiri dari:
- Nama pengirim.
- Pesan doa atau ucapan.
- Tombol Kirim Doa.

Behavior:
- Validasi nama dan pesan.
- Susun pesan secara otomatis.
- Encode pesan menggunakan URL encoding.
- Buka WhatsApp dengan pesan yang telah disiapkan.

Untuk versi pertama, ucapan tidak disimpan ke database.

Jangan menampilkan klaim bahwa pesan berhasil tersimpan.

### 7.8 Background Music

Fitur:
- Floating music toggle.
- Play dan pause.
- Visual state yang jelas.
- Musik dapat mulai setelah pengguna menekan Open Invitation.
- Pengunjung dapat menghentikan musik kapan saja.

Gunakan file audio lokal jika tersedia.

Jika audio tidak tersedia atau gagal diputar, website tetap berfungsi normal.

### 7.9 Navigation

Navigation shortcuts:
- Beranda.
- Detail Acara.
- Kenalan dengan Abi.
- Lokasi.
- Kirim Doa.

Behavior:
- Smooth scrolling.
- Active section indicator jika sesuai.
- Mobile-friendly.
- Tidak menghalangi konten.

### 7.10 Footer

Berisi:
- Identitas Khitanan Abi.
- Ucapan terima kasih.
- Copyright atau credit.

## 8. Animation Requirements

Gunakan GSAP dan ScrollTrigger.

### Cover Animation

- Fade-in background.
- Hanging lantern entrance.
- Photo frame reveal.
- Typography stagger reveal.
- Countdown entrance.
- Button reveal.

### Main Invitation Animation

- Smooth cover transition.
- Hero reveal.
- Section scroll reveal.
- Subtle parallax.
- Decorative floating movement.
- Countdown number transitions.
- Button hover microinteractions.

### Technical Requirements

- Register ScrollTrigger dengan benar.
- Gunakan `gsap.context()` di dalam React effects.
- Jalankan cleanup menggunakan `revert()`.
- Hindari duplicate ScrollTrigger instances.
- Hormati `prefers-reduced-motion`.
- Hindari animasi yang menghambat akses konten.
- Pastikan animasi tetap optimal pada perangkat mobile.

Motion harus terasa smooth, refined, dan tidak berlebihan.

## 9. Responsive Requirements

Mobile-first development.

Target ukuran:
- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.

Requirements:
- Tidak ada horizontal overflow.
- Cover harus proporsional pada smartphone.
- Foto tidak terdistorsi.
- Typography responsif.
- Countdown tetap terbaca.
- Ornamen tidak menghalangi konten.
- Navigation mudah digunakan.
- Layout desktop tetap terlihat elegan.

## 10. Accessibility

- Semantic HTML.
- Alt text untuk gambar.
- Keyboard-accessible controls.
- Visible focus states.
- Form labels.
- Kontras warna yang cukup.
- Reduced motion support.
- Touch targets yang memadai.

## 11. Performance

- Optimasi gambar ke WebP atau AVIF.
- Lazy-load gambar di luar viewport awal.
- Gunakan font secara efisien.
- Hindari dependency tidak diperlukan.
- Hindari layout shift.
- Batasi animasi berat.
- Pastikan production build berhasil.

## 12. Content and Configuration

Semua data acara harus disimpan dalam satu configuration file.

Contoh data:

```ts
export const invitation = {
  childName: "Abi",
  eventName: "Khitanan Abi",
  eventDate: "2027-01-01T09:00:00",
  startTime: "09:00",
  endTime: "Selesai",
  address: "[Alamat lengkap acara]",
  mapsUrl: "[Google Maps URL]",
  whatsappNumber: "[Nomor WhatsApp]",
  musicPath: "/audio/background-music.mp3",
  photos: {
    cover: "/images/abi/cover.webp",
    hero: "/images/abi/hero.webp",
    gallery: []
  }
};
```

Seluruh data di atas adalah contoh placeholder, bukan informasi acara yang telah dikonfirmasi.

Jangan mengarang:
- Tanggal acara.
- Jam acara.
- Alamat.
- Nomor WhatsApp.
- Informasi keluarga.
- Foto atau biodata Abi.

## 13. Suggested Project Structure

```text
khitanan-abi/
├── public/
│   ├── images/
│   │   └── abi/
│   ├── audio/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── IntroCover.tsx
│   │   ├── Navbar.tsx
│   │   ├── MusicToggle.tsx
│   │   ├── Countdown.tsx
│   │   └── SectionHeading.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── EventDetails.tsx
│   │   ├── AboutAbi.tsx
│   │   ├── Location.tsx
│   │   ├── Wishes.tsx
│   │   └── Footer.tsx
│   ├── animations/
│   │   └── gsap.ts
│   ├── config/
│   │   └── invitation.ts
│   ├── hooks/
│   ├── assets/
│   ├──