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
  musicPath: string;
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
  musicPath: "",
  photos: {
    cover: "/images/abi/abi-Photoroom.png",
    hero: "/images/abi/abi-Photoroom.png",
    about: "/images/abi/abi-Photoroom.png",
    gallery: ["/images/abi/abi-Photoroom.png"],
  },
};
