export interface InvitationPhotoConfig {
  cover: string;
  hero: string;
  about: string;
  gallery: string[];
}

export interface InvitationConfig {
  childName: string;
  eventName: string;
  subtitle: string;
  arabicGreeting: string;
  introMessage: string;
  /** ISO 8601 datetime string, e.g. "2026-12-19T09:00:00+07:00". Leave empty until confirmed by family. */
  eventDate: string;
  startTime: string;
  endTime: string;
  locationName: string;
  address: string;
  /** URL embed Google Maps (Share → Embed a map) untuk peta di halaman lokasi. */
  mapEmbedUrl: string;
  /** Link petunjuk arah Google Maps yang dibuka di tab baru. */
  mapDirectionsUrl: string;
  /** YouTube URL (watch / youtu.be / shorts) or a bare 11-character video id. Leave empty to disable. */
  musicPath: string;
  /** Detik awal pemutaran lagu (dan titik awal saat lagu diulang). */
  musicStartSeconds: number;
  photos: InvitationPhotoConfig;
}

/**
 * Konfigurasi terpusat Undangan Digital Khitanan Abidzar.
 * Isi data yang sudah dikonfirmasi oleh keluarga.
 */
export const invitation: InvitationConfig = {
  childName: "Abidzar Aska Syarif",
  eventName: "Khitanan Abidzar Aska Syarif",
  subtitle: "Thanksgiving Invitation",
  arabicGreeting: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  introMessage:
    "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara syukuran khitanan ananda Abidzar Aska Syarif.",
  eventDate: "2026-12-19T09:00:00+07:00",
  startTime: "09.00",
  endTime: "Selesai",
  locationName: "Warung Pari",
  address: "RT 3 RW 1 No. 40",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!3m2!1sid!2sid!4v1797334270375!5m2!1sid!2sid!6m8!1m7!1sERLv16SEwJtD6N8TfSrG_Q!2m2!1d-6.633470485179132!2d106.8078622243661!3f94.44203039834667!4f-15.537140644956395!5f0.7820865974627469",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-6.633470485179132,106.8078622243661",
  musicPath: "https://youtu.be/XFIzRDfgxq0?si=EQEI8AZclVY5IWUP",
  musicStartSeconds: 23,
  photos: {
    cover: "/images/abi/abi-Photoroom.png",
    hero: "/images/abi/abi-Photoroom.png",
    about: "/images/abi/abi-Photoroom.png",
    gallery: ["/images/abi/abi-Photoroom.png"],
  },
};
