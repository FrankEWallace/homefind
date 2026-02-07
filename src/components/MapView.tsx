import { useEffect, useRef } from "react";
import L from "leaflet";
import { motion } from "motion/react";
import { MapPin, X } from "lucide-react";

export interface PropertyMapData {
  id: string;
  title: string;
  location: string;
  price: number;
  period: "night" | "month";
  lat: number;
  lng: number;
  bedrooms: number;
  status: "available" | "reserved";
}

interface MapViewProps {
  properties: PropertyMapData[];
  onPropertyClick: (id: string) => void;
  onClose?: () => void;
  initialCenter?: [number, number];
  initialZoom?: number;
}

export function MapView({
  properties,
  onPropertyClick,
  onClose,
  initialCenter = [-6.7924, 39.2083], // Dar es Salaam
  initialZoom = 12,
}: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const mapIdRef = useRef(`map-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    // Initialize map
    if (!mapRef.current) {
      const map = L.map(mapIdRef.current, {
        center: initialCenter,
        zoom: initialZoom,
        zoomControl: true,
      });

      // Add tile layer with light style
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      mapRef.current = map;
    }

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Add property markers
    properties.forEach((property) => {
      const priceFormatted = new Intl.NumberFormat("en-TZ", {
        style: "currency",
        currency: "TZS",
        minimumFractionDigits: 0,
      }).format(property.price);

      // Create custom icon with price label
      const iconHtml = `
        <div class="custom-marker" data-status="${property.status}">
          <div class="marker-price">
            ${priceFormatted.replace("TZS", "TZS ")}
          </div>
          <div class="marker-pin"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: "custom-marker-wrapper",
        iconSize: [120, 50],
        iconAnchor: [60, 50],
      });

      const marker = L.marker([property.lat, property.lng], {
        icon: customIcon,
      }).addTo(mapRef.current!);

      // Add click event
      marker.on("click", () => {
        onPropertyClick(property.id);
      });

      // Add popup with property info
      const popupContent = `
        <div class="map-popup">
          <h4 class="popup-title">${property.title}</h4>
          <p class="popup-location">${property.location}</p>
          <p class="popup-details">${property.bedrooms} bed • ${property.status}</p>
        </div>
      `;

      marker.bindPopup(popupContent);

      markersRef.current.push(marker);
    });

    // Cleanup
    return () => {
      if (mapRef.current) {
        markersRef.current.forEach((marker) => marker.remove());
        markersRef.current = [];
      }
    };
  }, [properties, onPropertyClick, initialCenter, initialZoom]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={onClose ? "fixed inset-0 z-50 bg-background" : "relative w-full h-full"}
    >
      {/* Header */}
      {onClose && (
        <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-br from-primary to-secondary text-white px-4 py-6 shadow-custom-lg">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white">Property Map</h3>
                <p className="text-white/80 text-xs">{properties.length} properties</p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div id={mapIdRef.current} className="w-full h-full" style={{ paddingTop: onClose ? "88px" : "0" }} />

      {/* Legend */}
      {onClose && (
        <div className="absolute bottom-6 left-4 right-4 z-10 max-w-md mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-surface rounded-2xl shadow-custom-xl p-4 backdrop-blur-sm"
          >
            <div className="flex items-center justify-around gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-primary" />
                <span className="text-sm text-text-secondary">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-text-muted" />
                <span className="text-sm text-text-secondary">Reserved</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Leaflet Base Styles + Custom Styles */}
      <style>{`
        /* Leaflet Base Styles */
        .leaflet-pane,
        .leaflet-tile,
        .leaflet-marker-icon,
        .leaflet-marker-shadow,
        .leaflet-tile-container,
        .leaflet-pane > svg,
        .leaflet-pane > canvas,
        .leaflet-zoom-box,
        .leaflet-image-layer,
        .leaflet-layer {
          position: absolute;
          left: 0;
          top: 0;
        }
        
        .leaflet-container {
          overflow: hidden;
          -webkit-tap-highlight-color: transparent;
          background: #ddd;
          outline: 0;
          font: 12px/1.5 "Helvetica Neue", Arial, Helvetica, sans-serif;
        }
        
        .leaflet-tile,
        .leaflet-marker-icon,
        .leaflet-marker-shadow {
          user-select: none;
        }
        
        .leaflet-tile-pane { z-index: 200; }
        .leaflet-overlay-pane { z-index: 400; }
        .leaflet-shadow-pane { z-index: 500; }
        .leaflet-marker-pane { z-index: 600; }
        .leaflet-tooltip-pane { z-index: 650; }
        .leaflet-popup-pane { z-index: 700; }
        
        .leaflet-control {
          position: relative;
          z-index: 800;
          pointer-events: visiblePainted;
          pointer-events: auto;
        }
        
        .leaflet-top,
        .leaflet-bottom {
          position: absolute;
          z-index: 1000;
          pointer-events: none;
        }
        
        .leaflet-top {
          top: 0;
        }
        
        .leaflet-right {
          right: 0;
        }
        
        .leaflet-bottom {
          bottom: 0;
        }
        
        .leaflet-left {
          left: 0;
        }
        
        .leaflet-control {
          float: left;
          clear: both;
        }
        
        .leaflet-right .leaflet-control {
          float: right;
        }
        
        .leaflet-top .leaflet-control {
          margin-top: 10px;
        }
        
        .leaflet-bottom .leaflet-control {
          margin-bottom: 10px;
        }
        
        .leaflet-left .leaflet-control {
          margin-left: 10px;
        }
        
        .leaflet-right .leaflet-control {
          margin-right: 10px;
        }

        .leaflet-popup {
          position: absolute;
          text-align: center;
          margin-bottom: 20px;
        }
        
        .leaflet-popup-content-wrapper {
          padding: 1px;
          text-align: left;
          border-radius: 12px;
          background: white;
        }
        
        .leaflet-popup-content {
          margin: 13px 19px;
          line-height: 1.4;
        }
        
        .leaflet-popup-tip-container {
          width: 40px;
          height: 20px;
          position: absolute;
          left: 50%;
          margin-left: -20px;
          overflow: hidden;
          pointer-events: none;
        }
        
        .leaflet-popup-tip {
          width: 17px;
          height: 17px;
          padding: 1px;
          margin: -10px auto 0;
          transform: rotate(45deg);
          background: white;
        }
        
        .leaflet-control-zoom-in,
        .leaflet-control-zoom-out {
          font: bold 18px 'Lucida Console', Monaco, monospace;
          text-indent: 1px;
        }
        
        .leaflet-control-zoom a {
          width: 26px;
          height: 26px;
          text-align: center;
          text-decoration: none;
          color: black;
          display: block;
          background: white;
          cursor: pointer;
        }
        
        .leaflet-control-zoom a:hover {
          background-color: #f4f4f4;
          color: black;
        }

        .leaflet-touch .leaflet-control-zoom a {
          width: 30px;
          height: 30px;
          line-height: 30px;
        }

        .leaflet-container a.leaflet-popup-close-button {
          position: absolute;
          top: 0;
          right: 0;
          padding: 4px 4px 0 0;
          text-align: center;
          width: 18px;
          height: 14px;
          font: 16px/14px Tahoma, Verdana, sans-serif;
          color: #c3c3c3;
          text-decoration: none;
          font-weight: bold;
          background: transparent;
        }

        /* Custom Marker Styles */
        .custom-marker-wrapper {
          background: transparent;
          border: none;
        }

        .custom-marker {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .custom-marker:hover {
          transform: scale(1.05);
          z-index: 1000;
        }

        .marker-price {
          background: ${
            properties.find((p) => p.status === "available")
              ? "var(--color-primary)"
              : "var(--color-text-muted)"
          };
          color: white;
          padding: 6px 12px;
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 12px;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          position: relative;
        }

        .custom-marker[data-status="available"] .marker-price {
          background: var(--color-primary);
        }

        .custom-marker[data-status="reserved"] .marker-price {
          background: var(--color-text-muted);
        }

        .marker-pin {
          width: 0;
          height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 12px solid var(--color-primary);
          margin-top: -1px;
        }

        .custom-marker[data-status="reserved"] .marker-pin {
          border-top-color: var(--color-text-muted);
        }

        .map-popup {
          font-family: 'Inter', sans-serif;
          padding: 4px;
        }

        .popup-title {
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 4px;
          color: var(--color-text-primary);
        }

        .popup-location {
          font-size: 12px;
          color: var(--color-text-secondary);
          margin-bottom: 4px;
        }

        .popup-details {
          font-size: 11px;
          color: var(--color-text-muted);
        }

        .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .leaflet-popup-tip {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .leaflet-control-zoom {
          border: none !important;
          border-radius: 12px !important;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
        }

        .leaflet-control-zoom a {
          border: none !important;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          color: var(--color-text-primary) !important;
        }

        .leaflet-control-zoom a:hover {
          background-color: var(--color-primary) !important;
          color: white !important;
        }

        [data-theme="dark"] .leaflet-container {
          filter: invert(1) hue-rotate(180deg);
        }

        [data-theme="dark"] .custom-marker,
        [data-theme="dark"] .leaflet-popup-content-wrapper,
        [data-theme="dark"] .leaflet-control-zoom {
          filter: invert(1) hue-rotate(180deg);
        }
      `}</style>
    </motion.div>
  );
}
