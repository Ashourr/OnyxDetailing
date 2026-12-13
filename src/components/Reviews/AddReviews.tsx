"use client";

import { useEffect, useRef, useState } from "react";
import {
  ICON_CAMERA,
  ICON_STAR,
  ICON_TRASH_CAN,
  ICON_XMARK,
  Icon,
} from "@/components/Icons";

export interface UserTestimonial {
  id: string;
  name: string;
  text: string;
  stars: number;
  avatar?: string;
}

interface AddTestimonialModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<UserTestimonial, "id">) => void;
  isRtl?: boolean;
}

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

export default function AddTestimonialModal({
  open,
  onClose,
  onSubmit,
  isRtl = false,
}: AddTestimonialModalProps) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);
  const [hoverStars, setHoverStars] = useState(0);
  const [avatar, setAvatar] = useState<string | undefined>();
  const [fileError, setFileError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setName("");
    setText("");
    setStars(5);
    setHoverStars(0);
    setAvatar(undefined);
    setFileError(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFile = (file?: File) => {
    setFileError(null);
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError(
        isRtl ? "اختر ملف صورة صالح." : "Please select a valid image.",
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setFileError(
        isRtl ? "الحد الأقصى للصورة 2 ميجابايت." : "Max file size is 2MB.",
      );
      if (fileRef.current) fileRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    onSubmit({ name: name.trim(), text: text.trim(), stars, avatar });
    reset();
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        reset();
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeRating = hoverStars || stars;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="testimonial-modal-title"
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Compact Modal */}
      <div className="relative w-full max-w-md max-h-[88vh] overflow-y-auto rounded-2xl border border-onyx-border bg-onyx-surface p-5 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-onyx-border">
          <h3
            id="testimonial-modal-title"
            className="text-lg font-semibold tracking-tight text-onyx-text"
          >
            {isRtl ? "شارك تجربتك" : "Share your experience"}
          </h3>

          <button
            type="button"
            onClick={handleClose}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-onyx-border/70 bg-onyx-bg/60 text-onyx-muted hover:text-onyx-text transition-colors cursor-pointer"
            aria-label={isRtl ? "إغلاق" : "Close"}
          >
            <Icon icon={ICON_XMARK} className="w-3.5 h-3.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          {/* Large Stars */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-onyx-border bg-onyx-bg/70 px-3.5 py-2">
            <div
              className="flex items-center gap-1.5"
              onMouseLeave={() => setHoverStars(0)}
            >
              {Array.from({ length: 5 }).map((_, i) => {
                const value = i + 1;
                const filled = activeRating >= value;
                return (
                  <button
                    key={value}
                    type="button"
                    onMouseEnter={() => setHoverStars(value)}
                    onClick={() => setStars(value)}
                    className="p-1 rounded-md hover:scale-110 transition-transform cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-onyx-icon"
                    aria-label={isRtl ? `${value} نجوم` : `${value} stars`}
                  >
                    <Icon
                      icon={ICON_STAR}
                      className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                        filled ? "text-onyx-icon" : "text-onyx-border"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-semibold text-onyx-icon shrink-0">
              {activeRating}/5
            </span>
          </div>

          {/* Name */}
          <div>
            <label
              htmlFor="reviewer-name"
              className="block text-xs font-medium text-onyx-muted mb-1"
            >
              {isRtl ? "الاسم" : "Your name"}
            </label>
            <input
              id="reviewer-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isRtl ? "أحمد منصور" : "Jordan Rivera"}
              className="w-full px-3.5 py-2 rounded-xl border border-onyx-border bg-onyx-bg text-sm text-onyx-text placeholder:text-onyx-muted/50 focus:outline-none focus:border-onyx-icon transition-colors"
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="reviewer-message"
              className="block text-xs font-medium text-onyx-muted mb-1"
            >
              {isRtl ? "رأيك" : "Your review"}
            </label>
            <textarea
              id="reviewer-message"
              required
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                isRtl
                  ? "احكيلنا عن تجربتك باختصار..."
                  : "Share your experience briefly..."
              }
              className="w-full px-3.5 py-2 rounded-xl border border-onyx-border bg-onyx-bg text-sm leading-relaxed text-onyx-text placeholder:text-onyx-muted/50 focus:outline-none focus:border-onyx-icon transition-colors resize-none"
            />
          </div>

          {/* Compact Photo Row */}
          <div>
            <input
              ref={fileRef}
              id="reviewer-avatar"
              type="file"
              accept="image/*"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="hidden"
            />

            {!avatar ? (
              <label
                htmlFor="reviewer-avatar"
                className="flex items-center justify-between gap-2 w-full px-3.5 py-2 rounded-xl border border-dashed border-onyx-border bg-onyx-bg/50 hover:border-onyx-icon/60 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-medium text-onyx-muted">
                  <Icon icon={ICON_CAMERA} className="w-3.5 h-3.5 text-onyx-icon" />
                  <span>
                    {isRtl ? "إضافة صورة (اختياري)" : "Add photo (optional)"}
                  </span>
                </span>
                <span className="text-[11px] text-onyx-muted/60">
                  JPG / PNG / WEBP
                </span>
              </label>
            ) : (
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-onyx-border bg-onyx-bg/70">
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatar}
                    alt="Preview"
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover border border-onyx-border shrink-0"
                  />
                  <span className="text-xs text-onyx-muted truncate">
                    {isRtl ? "تم إرفاق الصورة" : "Photo attached"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAvatar(undefined);
                    setFileError(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <Icon icon={ICON_TRASH_CAN} className="w-3 h-3" />
                  {isRtl ? "إزالة" : "Remove"}
                </button>
              </div>
            )}

            {fileError && (
              <p className="mt-1 text-xs text-red-400">{fileError}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-0.5 inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text hover:opacity-90 transition-opacity cursor-pointer"
          >
            {isRtl ? "نشر التقييم" : "Publish review"}
          </button>
        </form>
      </div>
    </div>
  );
}
