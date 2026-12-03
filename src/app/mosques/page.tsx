"use client";

import React, { useState } from "react";
import { MapPin, Navigation, Compass } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { MosqueItem } from "@/lib/types";

export default function MosquesPage() {
  const { lang, t, location, setLocation } = useApp();
  const [mosques, setMosques] = useState<MosqueItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sourceAvailable, setSourceAvailable] = useState(true);

  const findNearby = (lat: number, lng: number) => {
    setLoading(true);
    setSearched(true);
    fetch(`/api/mosques?lat=${lat}&lng=${lng}`)
      .then((r) => r.json())
      .then((data) => {
        setMosques(data.mosques || []);
        setSourceAvailable(data.sourceAvailable !== false);
      })
      .catch(() => {
        setMosques([]);
        setSourceAvailable(false);
      })
      .finally(() => setLoading(false));
  };

  const detectAndFind = () => {
    if (!navigator.geolocation) {
      findNearby(location.lat, location.lng);
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          ...location,
          name: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          nameBn: `বর্তমান অবস্থান (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        findNearby(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        findNearby(location.lat, location.lng);
      }
    );
  };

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

        <div className="flex flex-wrap gap-2">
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
                ? "আমার অবস্থান থেকে খুঁজুন"
                : "Use My Location"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => findNearby(location.lat, location.lng)}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 text-xs sm:text-sm font-medium hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
          >
            <MapPin className="w-4 h-4" />
            <span>
              {lang === "bn" ? "নির্বাচিত শহরে খুঁজুন" : "Search Selected City"}
            </span>
          </button>
        </div>
      </div>

      {!searched ? (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-8 text-center space-y-3">
          <MapPin className="w-10 h-10 text-emerald-700 dark:text-emerald-400 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-emerald-100/75 max-w-md mx-auto">
            {lang === "bn"
              ? "আপনার নিকটস্থ মসজিদসমূহ দেখতে উপরের বাটনে ক্লিক করুন। আমরা কেবল বাস্তব OpenStreetMap ডেটা প্রদর্শন করি।"
              : "Click above to search real nearby mosques from OpenStreetMap data around your coordinates."}
          </p>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-32 rounded-2xl bg-emerald-900/5 dark:bg-emerald-400/5 animate-pulse"
            />
          ))}
        </div>
      ) : mosques.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 p-8 text-center space-y-2">
          <p className="font-semibold text-base">
            {lang === "bn" ? "কোনো মসজিদের তথ্য পাওয়া যায়নি" : "No mosque data available"}
          </p>
          <p className="text-xs text-slate-500">
            {sourceAvailable
              ? lang === "bn"
                ? "এই এলাকার ৩ কিমি-এর মধ্যে ম্যাপে নথিভুক্ত কোনো মসজিদ পাওয়া যায়নি।"
                : "No mapped mosques found within 3 km of this location."
              : lang === "bn"
              ? "ম্যাপ সার্ভারে সংযোগ করা যায়নি। অনুগ্রহ করে পরে চেষ্টা করুন।"
              : "Could not reach the map service right now. Please try again later."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mosques.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-5 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-base text-emerald-950 dark:text-emerald-50">
                    {m.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold shrink-0">
                    {m.distanceKm} km
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-emerald-100/65">{m.address}</p>
              </div>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{lang === "bn" ? "দিকনির্দেশনা দেখুন" : "Get Directions"}</span>
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
