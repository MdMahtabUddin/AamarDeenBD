"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { MapPin, Navigation, Compass, Users, ExternalLink } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { MosqueItem } from "@/lib/types";
import { BANGLADESH_CITIES } from "@/lib/services/prayer";

const MosqueMap = dynamic(
  () => import("@/components/mosques/MosqueMap").then((m) => m.MosqueMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-80 sm:h-96 bg-emerald-50 dark:bg-emerald-950/30 animate-pulse flex items-center justify-center text-xs text-slate-500">
        Loading interactive map...
      </div>
    ),
  }
);

export default function MosquesPage() {
  const { lang, t, location, setLocation } = useApp();
  const [allMosques, setAllMosques] = useState<MosqueItem[]>([]);
  const [regularMosques, setRegularMosques] = useState<MosqueItem[]>([]);
  const [womenMosques, setWomenMosques] = useState<MosqueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [sourceAvailable, setSourceAvailable] = useState(true);
  const [viewMode, setViewMode] = useState<"both" | "all" | "women">("both");
  const [selectedMosque, setSelectedMosque] = useState<MosqueItem | null>(null);
  const [gpsStatus, setGpsStatus] = useState<"idle" | "detecting" | "exact" | "denied">("idle");
  const [gpsAccuracy, setGpsAccuracy] = useState<number | null>(null);
  const autoGpsTriedRef = useRef(false);
  const locationRef = useRef(location);
  useEffect(() => {
    locationRef.current = location;
  }, [location]);

  useEffect(() => {
    let active = true;
    fetch(`/api/mosques?lat=${location.lat}&lng=${location.lng}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const byDistance = (a: MosqueItem, b: MosqueItem) => a.distanceKm - b.distanceKm;
        const all: MosqueItem[] = [...(data.mosques || [])].sort(byDistance);
        const regular: MosqueItem[] = [
          ...(data.regularMosques || all.filter((m) => !m.womenPrayer)),
        ].sort(byDistance);
        const women: MosqueItem[] = [
          ...(data.womenMosques || all.filter((m) => m.womenPrayer)),
        ].sort(byDistance);
        setAllMosques(all);
        setRegularMosques(regular);
        setWomenMosques(women);
        setSelectedMosque(null);
        setSourceAvailable(data.sourceAvailable !== false);
      })
      .catch(() => {
        if (!active) return;
        setAllMosques([]);
        setRegularMosques([]);
        setWomenMosques([]);
        setSourceAvailable(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [location.lat, location.lng]);

  const detectAndFind = useCallback(() => {
    if (!navigator.geolocation) {
      setGpsStatus("denied");
      return;
    }
    setGpsStatus("detecting");
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng, accuracy } = pos.coords;
        setGpsAccuracy(typeof accuracy === "number" ? accuracy : null);
        // Resolve the exact area name (e.g. Mohammadpur, Dhanmondi) so the
        // suggestions are clearly anchored to where the user actually is.
        let area = "";
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=14&accept-language=bn,en`
          );
          if (res.ok) {
            const data = await res.json();
            const a = data.address || {};
            area =
              a.suburb || a.neighbourhood || a.quarter || a.city_district || a.town || a.city || "";
          }
        } catch {
          // Area name is cosmetic; exact coordinates still drive the results.
        }
        setGpsStatus("exact");
        setLocation({
          ...locationRef.current,
          name: area || `GPS (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
          nameBn: area || `বর্তমান অবস্থান (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
          city: area || locationRef.current.city,
          lat,
          lng,
        });
      },
      () => {
        setGpsStatus("denied");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }, [setLocation]);

  // Use the exact device location by default so the nearest mosques around
  // the user's own area (Mohammadpur, Dhanmondi, ...) are suggested first.
  useEffect(() => {
    if (autoGpsTriedRef.current) return;
    autoGpsTriedRef.current = true;
    detectAndFind();
  }, [detectAndFind]);

  const handleSelectMosque = useCallback((m: MosqueItem) => {
    setSelectedMosque(m);
  }, []);

  const mapLat = selectedMosque?.lat ?? location.lat;
  const mapLng = selectedMosque?.lng ?? location.lng;
  const mapMarkers =
    viewMode === "women" ? womenMosques : allMosques;

  const formatDistance = (km: number) =>
    km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 2 : 1)} km`;

  const renderMosqueCard = (m: MosqueItem) => {
    const isSelected = selectedMosque?.id === m.id;
    const isNearest = allMosques[0]?.id === m.id;
    return (
      <div
        key={m.id}
        onClick={() => handleSelectMosque(m)}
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
            <span className="flex flex-col items-end gap-1 shrink-0">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                {formatDistance(m.distanceKm)}
              </span>
              {isNearest && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-bold">
                  {lang === "bn" ? "সবচেয়ে কাছের" : "Nearest"}
                </span>
              )}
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
              handleSelectMosque(m);
            }}
            className="px-3.5 py-2 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 text-xs font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
          >
            {lang === "bn" ? "ম্যাপে দেখুন" : "Pin on Map"}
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
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 dark:text-emerald-50">
            🕌 {t.nav.mosques}
          </h1>
          <p className="text-sm text-slate-600 dark:text-emerald-100/70">
            {lang === "bn" ? location.nameBn : location.name}
          </p>
          <p className="text-xs text-emerald-700 dark:text-emerald-300">
            {gpsStatus === "detecting"
              ? lang === "bn"
                ? "আপনার exact location খোঁজা হচ্ছে…"
                : "Finding your exact location…"
              : gpsStatus === "exact"
              ? lang === "bn"
                ? "আপনার exact location অনুযায়ী সবচেয়ে কাছের মসজিদ আগে দেখানো হচ্ছে"
                : "Showing the nearest mosques first, based on your exact location"
              : gpsStatus === "denied"
              ? lang === "bn"
                ? "GPS পাওয়া যায়নি — নির্বাচিত শহরের আশেপাশের মসজিদ দেখানো হচ্ছে"
                : "GPS unavailable — showing mosques around the selected city"
              : lang === "bn"
              ? "সবচেয়ে কাছের মসজিদ আগে দেখানো হচ্ছে"
              : "Nearest mosques are shown first"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={detectAndFind}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50"
          >
            <Compass className="w-4 h-4" />
            <span>
              {loading
                ? t.common.loading
                : lang === "bn"
                ? "আমার অবস্থান (GPS) দিয়ে খুঁজুন"
                : "Use My GPS Location"}
            </span>
          </button>

          <select
            value={
              Object.entries(BANGLADESH_CITIES).find(
                ([, c]) => Math.abs(c.lat - location.lat) < 0.05 && Math.abs(c.lng - location.lng) < 0.05
              )?.[0] || ""
            }
            onChange={(e) => {
              const city = BANGLADESH_CITIES[e.target.value];
              if (city) {
                setLoading(true);
                setGpsStatus("idle");
                setGpsAccuracy(null);
                setLocation(city);
              }
            }}
            className="px-3 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-white dark:bg-[#0d1c16] text-xs font-medium"
          >
            <option value="" disabled>
              {lang === "bn" ? "শহর পরিবর্তন করুন" : "Switch City"}
            </option>
            {Object.entries(BANGLADESH_CITIES).map(([slug, c]) => (
              <option key={slug} value={slug}>
                {lang === "bn" ? c.nameBn : c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* View Mode Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode("both")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            viewMode === "both"
              ? "bg-emerald-700 text-white"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
          }`}
        >
          {lang === "bn"
            ? `সব মসজিদ ও মহিলাদের জুমুআ আলাদা (${allMosques.length})`
            : `All + Women's Section (${allMosques.length})`}
        </button>
        <button
          type="button"
          onClick={() => setViewMode("women")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            viewMode === "women"
              ? "bg-amber-500 text-emerald-950"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10 text-emerald-800 dark:text-emerald-300"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>
            {lang === "bn"
              ? `শুধু মহিলাদের নামাজ ও জুমুআ (${womenMosques.length})`
              : `Women's Prayer / Jummah Only (${womenMosques.length})`}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode("all")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            viewMode === "all"
              ? "bg-emerald-700 text-white"
              : "bg-white dark:bg-[#0d1c16] border border-emerald-900/10"
          }`}
        >
          {lang === "bn"
            ? `একত্রে সব নিকটস্থ মসজিদ (${allMosques.length})`
            : `Combined List (${allMosques.length})`}
        </button>
      </div>

      {/* Interactive Multi-Pin Leaflet Map */}
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 overflow-hidden shadow-xs">
        <div className="px-5 py-3 border-b border-emerald-900/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-semibold flex items-center gap-1.5 text-emerald-900 dark:text-emerald-200">
            <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>
              {selectedMosque
                ? `${selectedMosque.name} (${selectedMosque.distanceKm} km)`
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

        <MosqueMap
          centerLat={location.lat}
          centerLng={location.lng}
          mosques={mapMarkers}
          selectedMosque={selectedMosque}
          onSelectMosque={handleSelectMosque}
          lang={lang}
          userAccuracy={gpsAccuracy}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-36 rounded-2xl bg-emerald-900/5 dark:bg-emerald-400/5 animate-pulse"
            />
          ))}
        </div>
      ) : allMosques.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center space-y-2">
          <p className="font-semibold text-base">
            {lang === "bn" ? "কোনো মসজিদের তথ্য পাওয়া যায়নি" : "No mosque data available"}
          </p>
          <p className="text-xs text-slate-500">
            {sourceAvailable
              ? lang === "bn"
                ? "এই এলাকার আশেপাশে ম্যাপে নথিভুক্ত কোনো মসজিদ পাওয়া যায়নি।"
                : "No mapped mosques found around this location."
              : lang === "bn"
              ? "ম্যাপ সার্ভারে সংযোগ করা যায়নি। অনুগ্রহ করে পরে চেষ্টা করুন।"
              : "Could not reach the map service right now."}
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Separate Section 1: Women's Prayer & Jummah Mosques */}
          {(viewMode === "both" || viewMode === "women") && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-500/20">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
                      {lang === "bn"
                        ? `মহিলাদের নামাজ ও জুমুআর মসজিদ (${womenMosques.length})`
                        : `Mosques with Women's Prayer & Jummah (${womenMosques.length})`}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-emerald-100/65">
                      {lang === "bn"
                        ? "যেসব মসজিদে মহিলাদের জন্য পৃথক নামাজ ও জুমুআর ব্যবস্থা রয়েছে (যাওয়ার আগে স্থানীয় সময় যাচাই করুন)"
                        : "Separate section of mosques with dedicated women's prayer/Jummah spaces"}
                    </p>
                  </div>
                </div>
              </div>

              {womenMosques.length === 0 ? (
                <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs sm:text-sm text-slate-600 dark:text-emerald-100/75">
                  {lang === "bn"
                    ? "এই এলাকার ৫০ কিমির মধ্যে মহিলাদের নামাজ সংযুক্ত কোনো মসজিদ পাওয়া যায়নি।"
                    : "No mosques with verified women's prayer spaces found within 50 km."}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {womenMosques.map(renderMosqueCard)}
                </div>
              )}
            </section>
          )}

          {/* Separate Section 2: All Nearby Mosques */}
          {(viewMode === "both" || viewMode === "all") && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-emerald-900/10 dark:border-emerald-400/15">
                <span className="w-8 h-8 rounded-xl bg-emerald-700/10 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                  🕌
                </span>
                <div>
                  <h2 className="font-bold text-lg text-emerald-950 dark:text-emerald-50">
                    {viewMode === "both"
                      ? lang === "bn"
                        ? `অন্যান্য নিকটস্থ মসজিদসমূহ (${regularMosques.length})`
                        : `Other Nearby Mosques (${regularMosques.length})`
                      : lang === "bn"
                      ? `সকল নিকটস্থ মসজিদ (${allMosques.length})`
                      : `All Nearby Mosques (${allMosques.length})`}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-emerald-100/65">
                    {lang === "bn"
                      ? "OpenStreetMap থেকে প্রাপ্ত আপনার আশেপাশের মসজিদসমূহ (দূরত্ব অনুযায়ী সাজানো)"
                      : "Nearby mosques fetched from OpenStreetMap sorted by distance"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(viewMode === "both" ? regularMosques : allMosques).map(renderMosqueCard)}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
