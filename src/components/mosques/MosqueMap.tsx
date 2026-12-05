"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MosqueItem } from "@/lib/types";

interface MosqueMapProps {
  centerLat: number;
  centerLng: number;
  mosques: MosqueItem[];
  selectedMosque: MosqueItem | null;
  onSelectMosque: (m: MosqueItem) => void;
  lang: "bn" | "en";
  userAccuracy?: number | null;
}

export function MosqueMap({
  centerLat,
  centerLng,
  mosques,
  selectedMosque,
  onSelectMosque,
  lang,
  userAccuracy,
}: MosqueMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<Record<string, L.Marker>>({});

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [centerLat, centerLng],
      zoom: 13,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-center when user location changes
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setView([centerLat, centerLng], 13);
    }
  }, [centerLat, centerLng]);

  // Update markers whenever mosques or center changes
  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group) return;
    group.clearLayers();
    markersByIdRef.current = {};

    // User location marker
    const userIcon = L.divIcon({
      className: "amardeen-user-pin",
      html: `<div style="width:16px;height:16px;border-radius:9999px;background:#2563eb;border:3px solid #ffffff;box-shadow:0 0 0 4px rgba(37,99,235,0.25);"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });

    L.marker([centerLat, centerLng], { icon: userIcon })
      .bindPopup(
        `<div style="font-family:sans-serif;font-size:12px;font-weight:600;">📍 ${
          lang === "bn" ? "আপনার অবস্থান" : "Your Location"
        }</div>`
      )
      .addTo(group);

    // GPS accuracy circle around the exact user position
    if (userAccuracy && userAccuracy > 0) {
      L.circle([centerLat, centerLng], {
        radius: userAccuracy,
        color: "#2563eb",
        weight: 1,
        fillColor: "#2563eb",
        fillOpacity: 0.12,
      }).addTo(group);
    }

    // Mosque pins
    mosques.forEach((m) => {
      const isWomen = Boolean(m.womenPrayer);
      const bg = isWomen ? "#d97706" : "#047857";
      const label = isWomen ? "👩" : "🕌";
      const icon = L.divIcon({
        className: "amardeen-mosque-pin",
        html: `<div style="width:30px;height:30px;border-radius:9999px;background:${bg};color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 4px 10px rgba(0,0,0,0.28);">${label}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}`;
      const womenBadge = isWomen
        ? `<div style="margin-top:4px;padding:3px 6px;border-radius:6px;background:#fef3c7;color:#92400e;font-size:11px;font-weight:600;">${
            lang === "bn" ? "মহিলাদের নামাজ/জুমুআর ব্যবস্থা" : "Women's Prayer / Jummah"
          }</div>`
        : "";

      const popupHtml = `
        <div style="font-family:sans-serif;min-width:180px;max-width:240px;">
          <div style="font-weight:700;font-size:13px;color:#064e3b;">${m.name}</div>
          <div style="font-size:11px;color:#475569;margin-top:2px;">${m.address} • <strong>${m.distanceKm} km</strong></div>
          ${womenBadge}
          <a href="${dirUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;padding:4px 10px;border-radius:8px;background:#047857;color:#fff;font-size:11px;font-weight:600;text-decoration:none;">
            ${lang === "bn" ? "দিকনির্দেশনা দেখুন ↗" : "Get Directions ↗"}
          </a>
        </div>
      `;

      const marker = L.marker([m.lat, m.lng], { icon })
        .bindPopup(popupHtml)
        .on("click", () => onSelectMosque(m))
        .addTo(group);

      markersByIdRef.current[m.id] = marker;
    });
    // Frame the exact user position together with the nearest mosques so
    // the closest suggestions around the user's area are visible first.
    if (mapRef.current && mosques.length > 0) {
      const nearest = [...mosques]
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 10);
      const bounds = L.latLngBounds([
        [centerLat, centerLng],
        ...nearest.map((m) => [m.lat, m.lng] as [number, number]),
      ]);
      mapRef.current.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
    }
  }, [mosques, centerLat, centerLng, lang, onSelectMosque, userAccuracy]);

  // Pan & open popup when a card is clicked
  useEffect(() => {
    if (!selectedMosque || !mapRef.current) return;
    mapRef.current.flyTo([selectedMosque.lat, selectedMosque.lng], 15, {
      duration: 0.6,
    });
    const marker = markersByIdRef.current[selectedMosque.id];
    if (marker) {
      marker.openPopup();
    }
  }, [selectedMosque]);

  return (
    <div className="relative w-full h-80 sm:h-96 rounded-b-3xl overflow-hidden">
      <div ref={containerRef} className="w-full h-full z-10" />
      <div className="absolute bottom-3 left-3 z-20 flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#0d1c16]/95 border border-emerald-900/15 text-[11px] font-medium shadow-md">
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 inline-block" />
          {lang === "bn" ? "সকল মসজিদ" : "All Mosques"}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-600 inline-block" />
          {lang === "bn" ? "মহিলাদের নামাজ/জুমুআ" : "Women's Prayer"}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
          {lang === "bn" ? "আপনার অবস্থান" : "You"}
        </span>
      </div>
    </div>
  );
}
