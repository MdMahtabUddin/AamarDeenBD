"use client";

import React, { useEffect, useState, useCallback } from "react";
import { MapPin, Navigation, Compass, Users, ExternalLink } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { MosqueItem } from "@/lib/types";

export default function MosquesPage() {
  const { lang, t, location, setLocation } = useApp();
  const [mosques, setMosques] = useState<MosqueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [sourceAvailable, setSourceAvailable] = useState(true);
  const [filter, setFilter] = useState<"all" | "women">("all");
  const [selectedMosque, setSelectedMosque] = useState<MosqueItem | null>(null);

  const findNearby = useCallback(async (lat: number, lng: number) => {
    setLoading(true);
    try {
      const r = await fetch(`/api/mosques?lat=${lat}&lng=${lng}`);
      const data = await r.json();
      const list: MosqueItem[] = data.mosques || [];
      setMosques(list);
      setSelectedMosque(list[0] || null);
      setSourceAvailable(data.sourceAvailable !== false);
    } catch {
      setMosques([]);
      setSourceAvailable(false);
    } finally {
      setLoading(false);
    }
  }, []);

  // Automatically load nearby mosques when page opens
  useEffect(() => {
    let active = true;
    fetch(`/api/mosques?lat=${location.lat}&lng=${location.lng}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const list: MosqueItem[] = data.mosques || [];
        setMosques(list);
        setSelectedMosque(list[0] || null);
        setSourceAvailable(data.sourceAvailable !== false);
      })
      .catch(() => {
        if (!active) return;
        setMosques([]);
        setSourceAvailable(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [location.lat, location.lng]);

  const detectAndFind = () => {
    if (!navigator.geolocation) {
      void findNearby(location.lat, location.lng);
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          ...location,
          name: `GPS (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
          nameBn: `বর্তমান অবস্থান (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        void findNearby(location.lat, location.lng);
      }
    );
  };

  const displayed =
    filter === "women" ? mosques.filter((m) => m.womenPrayer) : mosques;
  const womenCount = mosques.filter((m) => m.womenPrayer).length;

  const mapLat = selectedMosque?.lat ?? location.lat;
  const mapLng = selectedMosque?.lng ?? location.lng;
  const delta = 0.012;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    mapLng - delta
  }%2C${mapLat - delta}%2C${mapLng + delta}%2C${mapLat + delta}&layer=mapnik&marker=${mapLat}%2C${mapLng}`;

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
            🕌 {t.nav.mosques}
          </h1>
          <p className="text-sm text-slate-600 dark:text-emerald-100/70">
            {lang === "bn" ? location.nameBn : location.name}
          </p>
        </div>

        <button
          type="button"
          onClick={detectAndFind}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>
            {loading
              ? t.common.loading
              : lang === "bn"
              ? "আমার বর্তমান অবস্থান (GPS) ব্যবহার করুন"
              : "Use My GPS Location"}
          </span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            filter === "all"
              ? "bg-emerald-700 text-white"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
          }`}
        >
          {lang === "bn"
            ? `সব নিকটস্থ মসজিদ (${mosques.length})`
            : `All Nearby Mosques (${mosques.length})`}
        </button>
        <button
          type="button"
          onClick={() => setFilter("women")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            filter === "women"
              ? "bg-amber-500 text-emerald-950"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10 text-emerald-800 dark:text-emerald-300"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>
            {lang === "bn"
              ? `মহিলাদের নামাজ ও জুমুআর মসজিদ (${womenCount})`
              : `Women's Prayer / Jummah (${womenCount})`}
          </span>
        </button>
      </div>

      {/* Interactive Embedded Map */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 overflow-hidden shadow-xs">
        <div className="px-5 py-3 border-b border-emerald-900/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-semibold flex items-center gap-1.5 text-emerald-900 dark:text-emerald-200">
            <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>
              {selectedMosque
                ? selectedMosque.name
                : lang === "bn"
                ? location.nameBn
                : location.name}
            </span>
          </div>
          <a
            href={`https://www.openstreetmap.org/?mlat=${mapLat}&mlon=${mapLng}#map=16/${mapLat}/${mapLng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
          >
            <span>{lang === "bn" ? "বড় ম্যাপে দেখুন" : "Open Full Map"}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="w-full h-72 sm:h-80 bg-emerald-50 dark:bg-emerald-950/30">
          <iframe
            title="Nearby Mosques Map"
            src={osmEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>

      {/* Mosque Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-36 rounded-2xl bg-emerald-900/5 dark:bg-emerald-400/5 animate-pulse"
            />
          ))}
        </div>
      ) : displayed.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center space-y-2">
          <p className="font-semibold text-base">
            {lang === "bn" ? "কোনো মসজিদের তথ্য পাওয়া যায়নি" : "No mosque data available"}
          </p>
          <p className="text-xs text-slate-500">
            {sourceAvailable
              ? lang === "bn"
                ? "এই ফিল্টারে কোনো মসজিদ পাওয়া যায়নি। 'সব নিকটস্থ মসজিদ' ট্যাব দেখুন অথবা আপনার অবস্থান পরিবর্তন করুন।"
                : "No mosques matched this filter around your coordinates."
              : lang === "bn"
              ? "ম্যাপ সার্ভারে সংযোগ করা যায়নি। অনুগ্রহ করে পরে চেষ্টা করুন।"
              : "Could not reach the map service right now. Please try again later."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayed.map((m) => {
            const isSelected = selectedMosque?.id === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedMosque(m)}
                className={`cursor-pointer rounded-2xl bg-white dark:bg-[#0d1c16] border p-5 shadow-xs flex flex-col justify-between gap-4 transition-all ${
                  isSelected
                    ? "border-emerald-600 ring-2 ring-emerald-500/20"
                    : "border-emerald-900/10 dark:border-emerald-400/15 hover:border-emerald-600/40"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-base text-emerald-950 dark:text-emerald-50">
                      {m.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shrink-0">
                      {m.distanceKm} km
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-emerald-100/65">{m.address}</p>

                  {m.womenPrayer && (
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 space-y-0.5">
                      <div className="font-bold flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>
                          {lang === "bn"
                            ? "মহিলাদের নামাজ ও জুমুআর ব্যবস্থা"
                            : "Women's Prayer / Jummah Space"}
                        </span>
                      </div>
                      <p>{lang === "bn" ? m.womenNoteBn : m.womenNoteEn}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedMosque(m);
                    }}
                    className="px-3.5 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 text-xs font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                  >
                    {lang === "bn" ? "ম্যাপে পিন করুন" : "Show on Map"}
                  </button>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{lang === "bn" ? "দিকনির্দেশনা (Directions)" : "Get Directions"}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
