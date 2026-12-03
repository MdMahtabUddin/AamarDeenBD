"use client";

import React, { useEffect, useState } from "react";
import { Compass, MapPin, Info, Navigation } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { calculateQiblaDirection } from "@/lib/services/prayer";

export function QiblaCompass() {
  const { lang, location } = useApp();
  const [heading, setHeading] = useState<number | null>(null);
  const [permissionState, setPermissionState] = useState<
    "idle" | "granted" | "denied" | "unsupported"
  >("idle");

  const { bearing, distanceKm } = calculateQiblaDirection(location.lat, location.lng);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hasOrientation = "DeviceOrientationEvent" in window;
    if (!hasOrientation) {
      setPermissionState("unsupported");
      return;
    }

    const handleOrientation = (e: DeviceOrientationEvent & { webkitCompassHeading?: number }) => {
      if (typeof e.webkitCompassHeading === "number") {
        setHeading(e.webkitCompassHeading);
      } else if (typeof e.alpha === "number") {
        setHeading((360 - e.alpha) % 360);
      }
    };

    const devOrient = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    };

    if (typeof devOrient.requestPermission !== "function") {
      window.addEventListener("deviceorientation", handleOrientation, true);
      return () => window.removeEventListener("deviceorientation", handleOrientation, true);
    }
  }, []);

  const requestCompassPermission = async () => {
    const devOrient = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    if (typeof devOrient.requestPermission === "function") {
      try {
        const res = await devOrient.requestPermission();
        if (res === "granted") {
          setPermissionState("granted");
          window.addEventListener(
            "deviceorientation",
            (e: DeviceOrientationEvent & { webkitCompassHeading?: number }) => {
              if (typeof e.webkitCompassHeading === "number") setHeading(e.webkitCompassHeading);
              else if (typeof e.alpha === "number") setHeading((360 - e.alpha) % 360);
            },
            true
          );
        } else {
          setPermissionState("denied");
        }
      } catch {
        setPermissionState("denied");
      }
    } else {
      setPermissionState("unsupported");
    }
  };

  const needleRotation = heading !== null ? bearing - heading : bearing;

  return (
    <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Compass Dial */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 border-emerald-700/20 dark:border-emerald-400/20 bg-gradient-to-b from-emerald-50/70 to-white dark:from-emerald-950/50 dark:to-[#0d1c16] shadow-inner flex items-center justify-center">
            {/* Cardinal points */}
            <span className="absolute top-3 font-bold text-xs text-emerald-800 dark:text-emerald-300">N</span>
            <span className="absolute bottom-3 font-bold text-xs text-slate-400">S</span>
            <span className="absolute right-3.5 font-bold text-xs text-slate-400">E</span>
            <span className="absolute left-3.5 font-bold text-xs text-slate-400">W</span>

            {/* Rotating Needle */}
            <div
              className="w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
              style={{ transform: `rotate(${needleRotation}deg)` }}
            >
              <div className="relative flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center shadow-md -mt-20">
                  🕋
                </div>
                <div className="w-1 h-20 bg-gradient-to-t from-transparent to-emerald-700 dark:to-emerald-400 rounded-full" />
              </div>
            </div>

            <div className="absolute w-4 h-4 rounded-full bg-amber-500 border-2 border-white dark:border-[#0d1c16]" />
          </div>

          <p className="mt-4 text-xs text-slate-500 dark:text-emerald-100/60 text-center">
            {heading !== null
              ? lang === "bn"
                ? "লাইভ কম্পাস সক্রিয় রয়েছে"
                : "Live device compass active"
              : lang === "bn"
              ? "স্ট্যাটিক কিবলা দিকনির্দেশনা (উত্তর দিক সাপেক্ষে)"
              : "Static Qibla direction relative to True North"}
          </p>
        </div>

        {/* Info & Controls */}
        <div className="space-y-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
              <Compass className="w-4 h-4" />
              <span>{lang === "bn" ? "কিবলার দিক" : "Qibla Direction"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-950 dark:text-emerald-50">
              {bearing}° {lang === "bn" ? "উত্তর দিক থেকে" : "from North"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 dark:border-emerald-400/10">
              <div className="text-xs text-slate-500 dark:text-emerald-100/60 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                {lang === "bn" ? "আপনার অবস্থান" : "Your Location"}
              </div>
              <div className="font-semibold text-sm">
                {lang === "bn" ? location.nameBn : location.name}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-900/10 dark:border-emerald-400/10">
              <div className="text-xs text-slate-500 dark:text-emerald-100/60 mb-1 flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5 text-amber-600" />
                {lang === "bn" ? "কাবা শরীফের দূরত্ব" : "Distance to Kaaba"}
              </div>
              <div className="font-semibold text-sm">
                {distanceKm.toLocaleString()} {lang === "bn" ? "কিমি" : "km"}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300">
              <Info className="w-4 h-4 shrink-0" />
              <span>{lang === "bn" ? "কম্পাস ব্যবহারের নির্দেশিকা" : "Compass Permission & Fallback"}</span>
            </div>
            <p className="text-slate-600 dark:text-emerald-100/75 leading-relaxed">
              {lang === "bn"
                ? "মোবাইল ডিভাইসে লাইভ কম্পাস ব্যবহারের জন্য ডিভাইস ওরিয়েন্টেশন অনুমতি প্রয়োজন। ডেস্কটপ বা কম্পাস সেন্সর না থাকলে উপরের ডিগ্রি অনুযায়ী উত্তর দিক থেকে কিবলা নির্ধারণ করুন।"
                : "Mobile browsers require Device Orientation permission for live compass tracking. If unavailable on desktop, use the static bearing relative to North."}
            </p>
            {permissionState !== "granted" && (
              <button
                type="button"
                onClick={requestCompassPermission}
                className="mt-1 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
              >
                {lang === "bn" ? "লাইভ কম্পাস চালু করুন" : "Enable Live Compass"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
