"use client";

import React, { useState } from "react";
import { ImageDown, Loader2 } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Generates a beautiful shareable image card (1080x1080) of an ayah/dua/
 * hadith that users can post on Facebook/WhatsApp — great for spreading
 * the deen and the site.
 */
export function ShareImageButton({
  heading,
  arabic,
  translation,
  reference,
}: {
  heading: string;
  arabic: string;
  translation: string;
  reference: string;
}) {
  const { lang } = useApp();
  const [busy, setBusy] = useState(false);

  const generate = async () => {
    setBusy(true);
    try {
      const size = 1080;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "#065f46");
      grad.addColorStop(0.55, "#047857");
      grad.addColorStop(1, "#022c22");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = "rgba(252,211,77,0.65)";
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, size - 96, size - 96);
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(66, 66, size - 132, size - 132);

      ctx.textAlign = "center";
      ctx.fillStyle = "#fcd34d";
      ctx.font = "700 40px sans-serif";
      ctx.fillText(heading, size / 2, 165);

      ctx.fillStyle = "#ffffff";
      ctx.font = "64px serif";
      let y = 300;
      for (const line of wrapText(ctx, arabic, size - 260).slice(0, 5)) {
        ctx.fillText(line, size / 2, y);
        y += 96;
      }

      y += 30;
      ctx.fillStyle = "#ecfdf5";
      ctx.font = "40px sans-serif";
      for (const line of wrapText(ctx, translation, size - 240).slice(0, 5)) {
        ctx.fillText(line, size / 2, y);
        y += 58;
      }

      ctx.fillStyle = "#fcd34d";
      ctx.font = "600 36px sans-serif";
      ctx.fillText(reference, size / 2, size - 170);

      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.font = "700 38px sans-serif";
      ctx.fillText("AmarDeen — আমার দ্বীন", size / 2, size - 105);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) return;
      const file = new File([blob], "amardeen-share.png", { type: "image/png" });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: heading }).catch(() => {});
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "amardeen-share.png";
        a.click();
        URL.revokeObjectURL(url);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={generate}
      disabled={busy}
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-semibold transition-all hover:-translate-y-px hover:bg-amber-500/25 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
    >
      {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImageDown className="w-3.5 h-3.5" />}
      {lang === "bn" ? "ছবি হিসেবে শেয়ার" : "Share as Image"}
    </button>
  );
}
