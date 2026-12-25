"use client";

import { useEffect, useRef } from "react";
import type L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CATEGORY_CONFIG } from "@/lib/checkServices";
import type { OverpassCategory, OverpassResult, RadiusMeters } from "@/types/check";

type LeafletPinMapProps = {
  lat: number;
  lng: number;
  radius: RadiusMeters;
  overpass?: OverpassResult;
  visibleCategories: Record<OverpassCategory, boolean>;
  onSelectCoords: (lat: number, lng: number, label?: string) => void;
};

export function LeafletPinMap({
  lat,
  lng,
  radius,
  overpass,
  visibleCategories,
  onSelectCoords,
}: LeafletPinMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const circleRef = useRef<L.Circle | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectCoords);

  useEffect(() => {
    onSelectRef.current = onSelectCoords;
  }, [onSelectCoords]);

  useEffect(() => {
    let active = true;
    let mapInstance: L.Map | null = null;

    async function initMap() {
      if (!containerRef.current || mapRef.current) return;
      const leaflet = (await import("leaflet")).default;
      if (!active || !containerRef.current) return;

      mapInstance = leaflet.map(containerRef.current, {
        center: [lat, lng],
        zoom: 15,
        zoomControl: true,
      });

      leaflet
        .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        })
        .addTo(mapInstance);

      const pinIcon = leaflet.divIcon({
        className: "pinproof-map-pin",
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#E8602C;border:3px solid #14201B;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = leaflet
        .marker([lat, lng], { draggable: true, icon: pinIcon })
        .addTo(mapInstance);

      marker.on("dragend", () => {
        const pos = marker.getLatLng();
        onSelectRef.current(
          Number(pos.lat.toFixed(5)),
          Number(pos.lng.toFixed(5)),
          `Pinned (${pos.lat.toFixed(4)}, ${pos.lng.toFixed(4)})`,
        );
      });

      const circle = leaflet
        .circle([lat, lng], {
          radius,
          color: "#1F4D3A",
          weight: 2,
          dashArray: "6 5",
          fillColor: "#1F4D3A",
          fillOpacity: 0.08,
        })
        .addTo(mapInstance);

      const overlayGroup = leaflet.layerGroup().addTo(mapInstance);

      mapInstance.on("click", (e: L.LeafletMouseEvent) => {
        onSelectRef.current(
          Number(e.latlng.lat.toFixed(5)),
          Number(e.latlng.lng.toFixed(5)),
          `Map click (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`,
        );
      });

      mapRef.current = mapInstance;
      markerRef.current = marker;
      circleRef.current = circle;
      layerGroupRef.current = overlayGroup;
    }

    initMap();

    return () => {
      active = false;
      if (mapInstance) {
        mapInstance.remove();
      }
      mapRef.current = null;
      markerRef.current = null;
      circleRef.current = null;
      layerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync pin position & radius circle
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    const circle = circleRef.current;
    if (!map || !marker || !circle) return;

    marker.setLatLng([lat, lng]);
    circle.setLatLng([lat, lng]);
    circle.setRadius(radius);

    const targetZoom = radius === 500 ? 15 : radius === 1000 ? 14 : 13;
    map.setView([lat, lng], targetZoom, { animate: true });
  }, [lat, lng, radius]);

  // Sync Overpass category markers
  useEffect(() => {
    let cancelled = false;
    async function renderMarkers() {
      const group = layerGroupRef.current;
      if (!group) return;
      const leaflet = (await import("leaflet")).default;
      if (cancelled) return;

      group.clearLayers();
      if (!overpass) return;

      for (const meta of CATEGORY_CONFIG) {
        if (!visibleCategories[meta.key]) continue;
        const summary = overpass.categories[meta.key];
        if (!summary) continue;

        for (const item of summary.items.slice(0, 60)) {
          const dot = leaflet.circleMarker([item.lat, item.lng], {
            radius: 5,
            color: "#14201B",
            weight: 1,
            fillColor: meta.color,
            fillOpacity: 0.9,
          });
          dot.bindPopup(
            `<strong>${item.name}</strong><br/><span>${meta.label} · ${item.distanceMeters} m</span>`,
          );
          dot.addTo(group);
        }
      }
    }
    renderMarkers();
    return () => {
      cancelled = true;
    };
  }, [overpass, visibleCategories]);

  return (
    <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-3">
      <div
        ref={containerRef}
        className="h-[340px] w-full rounded-[2px] border border-[var(--rule)] sm:h-[420px]"
        aria-label="Interactive OpenStreetMap neighbourhood map"
      />
      <p className="mt-2 font-mono text-[11px] text-[var(--ink-muted)]">
        Click anywhere on the map or drag the orange pin · Radius circle:{" "}
        {radius >= 1000 ? `${radius / 1000} km` : `${radius} m`} · Map data ©
        OpenStreetMap contributors.
      </p>
    </div>
  );
}
