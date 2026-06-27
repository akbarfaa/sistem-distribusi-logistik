import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Hub {
  city: string;
  code: string;
  coords: [number, number];
  role: string;
  name: string;
  address: string;
  image: string;
}

interface CoverageMapProps {
  hubsList: Hub[];
  activeHub: Hub | null;
  setActiveHub: (hub: Hub | null) => void;
}

// Controller component to automatically pan and zoom Leaflet map to active hub coordinates
function MapController({ activeHub }: { activeHub: Hub | null }) {
  const map = useMap();

  useEffect(() => {
    if (activeHub) {
      map.flyTo(activeHub.coords, 8.5, {
        animate: true,
        duration: 1.2,
      });
    } else {
      // Default viewpoint covering the Java-Bali corridor
      map.flyTo([-7.2, 110.0], 6.5, {
        animate: true,
        duration: 1.2,
      });
    }
  }, [activeHub, map]);

  return null;
}

export default function CoverageMap({ hubsList, activeHub, setActiveHub }: CoverageMapProps) {
  // Custom pulsing orange marker styled with Tailwind classes inside Leaflet divIcon
  const createCustomMarker = (isActive: boolean) => {
    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div class="relative flex items-center justify-center">
          <span class="absolute inset-0 -m-2 rounded-full bg-orange/40 transition-all ${
            isActive ? "animate-ping scale-150" : "scale-100"
          }"></span>
          <span class="relative block h-4.5 w-4.5 rounded-full bg-orange ring-2 ring-navy transition-transform duration-300 ${
            isActive ? "scale-125" : ""
          }"></span>
        </div>
      `,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10],
    });
  };

  return (
    <div className="relative h-full w-full">
      <style>{`
        /* Applies dark blueprint theme filters to standard OpenStreetMap tiles */
        .dark-map .leaflet-tile-container {
          filter: invert(1) hue-rotate(185deg) brightness(0.7) contrast(1.15);
        }
        .dark-map {
          background: #06111C !important;
        }
        .custom-div-icon {
          background: none;
          border: none;
        }
        .leaflet-popup-content-wrapper {
          background: #0B1F33 !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 0px !important;
          padding: 0px !important;
        }
        .leaflet-popup-content {
          margin: 0px !important;
          width: 256px !important;
        }
        .leaflet-popup-tip {
          background: #0B1F33 !important;
          border-left: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
        }
      `}</style>
      <MapContainer
        center={[-7.2, 110.0]}
        zoom={6.5}
        className="dark-map h-full w-full"
        zoomControl={true}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController activeHub={activeHub} />
        {hubsList.map((h) => (
          <Marker
            key={h.code}
            position={h.coords}
            icon={createCustomMarker(activeHub?.code === h.code)}
            eventHandlers={{
              click: () => {
                setActiveHub(h);
              },
              mouseover: () => {
                setActiveHub(h);
              },
            }}
          >
            <Popup closeButton={false}>
              <div className="w-64 p-3 text-primary-foreground">
                <div className="relative h-28 w-full overflow-hidden border border-primary-foreground/10 bg-navy-dark">
                  <img
                    src={h.image}
                    alt={h.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-orange">
                      {h.code} · {h.role}
                    </span>
                    <span className="inline-flex h-2 w-2 rounded-full bg-success animate-pulse" />
                  </div>
                  <h4 className="mt-1 text-[13px] font-bold text-primary-foreground leading-tight">
                    {h.name}
                  </h4>
                  <p className="mt-1.5 font-mono text-[9px] text-primary-foreground/60 leading-normal">
                    {h.address}
                  </p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
