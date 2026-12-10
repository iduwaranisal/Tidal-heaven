"use client";

import { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";

interface ImageUploadButtonProps {
  onFileSelect: (file: File) => Promise<void> | void;
  title?: string;
  variant?: "overlay" | "button" | "compact";
  disabled?: boolean;
  hasFile?: boolean;
}

export default function ImageUploadButton({
  onFileSelect,
  title = "Upload image",
  variant = "overlay",
  disabled = false,
  hasFile = false,
}: ImageUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      await onFileSelect(file);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <input
        aria-label={title}
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={disabled || busy}
        onChange={handleChange}
      />
      {variant === "overlay" ? (
        <button
          type="button"
          title={title}
          disabled={disabled || busy}
          onClick={() => inputRef.current?.click()}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#0D3B52]/90 hover:bg-[#B69156] text-white shadow-md backdrop-blur-xs flex items-center justify-center transition-all duration-200 hover:scale-105 disabled:opacity-50"
        >
          {busy ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Upload className="w-4 h-4" />
          )}
        </button>
      ) : (
        <button
          type="button"
          title={title}
          disabled={disabled || busy}
          onClick={() => inputRef.current?.click()}
          className={`${
            variant === "compact" ? "w-8 h-8 rounded-lg" : "w-10 h-10 rounded-xl"
          } border flex items-center justify-center transition-all shrink-0 ${
            hasFile
              ? "bg-emerald-50 border-emerald-400 text-emerald-700"
              : "bg-white border-[#DCCBB2] text-[#0D3B52] hover:bg-[#0D3B52] hover:text-white hover:border-[#0D3B52]"
          } disabled:opacity-50`}
        >
          {busy ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Upload className="w-4 h-4" />
          )}
        </button>
      )}
    </>
  );
}
