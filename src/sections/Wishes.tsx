import React, { useState } from "react";
import { Send } from "lucide-react";
import { InvitationConfig } from "../config/invitation";
import { spawnGoldSparks } from "../animations/gsap";
import { isWishesOnline, useWishes } from "../hooks/useWishes";
import { IslamicStar } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";
import { SectionHeading } from "../components/SectionHeading";

interface WishesProps {
  config: InvitationConfig;
}

export const Wishes: React.FC<WishesProps> = ({ config }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { wishes, isLoading, loadError, sendWish } = useWishes();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setStatus("Mohon lengkapi nama dan doa atau ucapan terlebih dahulu.");
      return;
    }

    const button = e.currentTarget.querySelector<HTMLButtonElement>(
      'button[type="submit"]'
    );
    if (button) {
      const rect = button.getBoundingClientRect();
      spawnGoldSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
    }

    setIsSending(true);
    setStatus("");

    try {
      await sendWish(trimmedName, trimmedMessage);
      setName("");
      setMessage("");
      setStatus(
        isWishesOnline
          ? "Doa dan ucapan Anda sudah terkirim dan tampil untuk semua tamu. Terima kasih."
          : "Doa dan ucapan Anda sudah tersimpan di perangkat ini. Terima kasih."
      );
    } catch (error) {
      setStatus(
        import.meta.env.DEV && error instanceof Error
          ? error.message
          : "Doa gagal terkirim. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="wish"
      data-slide
      className="presentation-slide bg-beige-silk"
    >
      <IslamicStar
        data-match="emblem"
        className="absolute -bottom-24 -right-24 h-[18rem] w-[18rem] text-gold/20"
      />

      <MotionField variant="bottomLeft" />

      <div className="slide-scroll px-5 pt-14 pb-20">
        <div className="m-auto w-full max-w-xl">
        <SectionHeading
          eyebrow="Untaian Doa"
          title="Kirim Doa & Ucapan"
          subtitle={`Tuliskan doa terbaik Anda untuk ananda ${config.childName}. Doa dan ucapan akan langsung tampil di bawah.`}
        />

        <form
          data-reveal
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 space-y-4 border border-gold/75 bg-white/95 p-5 shadow-[0_20px_42px_-24px_rgba(89,71,55,0.3)] sm:p-7"
        >
          <div>
            <label
              htmlFor="guest-name"
              className="font-serif mb-1.5 block text-lg font-semibold italic text-deep"
            >
              Nama Anda
            </label>
            <input
              id="guest-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Keluarga Bapak Ahmad"
              required
              maxLength={60}
              className="min-h-[50px] w-full rounded-[3px] border border-brown/60 bg-ivory/40 px-4 py-3 text-base text-deep transition-colors placeholder:text-ink-muted/55 focus:border-gold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="guest-wish"
              className="font-serif mb-1.5 block text-lg font-semibold italic text-deep"
            >
              Doa atau Ucapan
            </label>
            <textarea
              id="guest-wish"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Tuliskan doa dan harapan terbaik untuk ananda ${config.childName}...`}
              required
              maxLength={500}
              className="min-h-[104px] w-full resize-y rounded-[3px] border border-brown/60 bg-ivory/40 px-4 py-3 text-base text-deep transition-colors placeholder:text-ink-muted/55 focus:border-gold focus:bg-white focus:outline-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              data-magnetic
              disabled={isSending}
              className="btn-classic w-full sm:w-auto"
            >
              <span>{isSending ? "Mengirim..." : "Kirim Doa"}</span>
              <Send className="h-4 w-4 text-gold" aria-hidden="true" />
            </button>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="min-h-[1.4rem] text-sm font-medium text-deep/90"
          >
            {status}
          </p>

          {(isLoading || loadError || wishes.length > 0) && (
            <div className="border-t border-gold/40 pt-4">
              <p className="font-serif text-sm font-semibold tracking-[0.18em] uppercase text-brown">
                Doa & Ucapan
              </p>

              {isLoading && (
                <p className="mt-3 text-sm italic text-ink-muted">
                  Memuat doa terbaru...
                </p>
              )}

              {loadError && (
                <p className="mt-3 text-sm text-deep/90">{loadError}</p>
              )}

              {wishes.length > 0 && (
                <ul
                  aria-live="polite"
                  className="mt-3 max-h-[13rem] space-y-3 overflow-y-auto pr-1"
                >
                  {wishes.map((wish) => (
                    <li
                      key={wish.id}
                      className="rounded-2xl rounded-tl-sm border border-gold/55 bg-ivory/70 px-4 py-3 text-left shadow-[0_12px_26px_-22px_rgba(89,71,55,0.5)]"
                    >
                      <p className="font-serif text-sm font-semibold italic text-brown">
                        {wish.name}
                      </p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed whitespace-pre-line text-deep">
                        {wish.message}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </form>
        </div>
      </div>
    </section>
  );
};
