"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Pedido } from "@/types/database";

// Fix for default marker icon in Leaflet + Next.js
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
  pedidos: Pedido[];
}

interface Location {
  id: string;
  lat: number;
  lng: number;
  label: string;
  pedido: number;
}

// Component to handle auto-fitting the map bounds when points are loaded
function FitBounds({ locations }: { locations: Location[] }) {
  const map = useMap();
  useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(locations.map((loc) => [loc.lat, loc.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [locations, map]);
  return null;
}

export default function MapComponent({ pedidos }: MapProps) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const geocodeAddresses = async () => {
      setIsLoading(true);
      const newLocations: Location[] = [];

      for (const pedido of pedidos) {
        // Construct a full address for better geocoding using all available fields
        const fullAddress = `${pedido.endereco}, ${pedido.numero || ""}, ${pedido.bairro || ""}, Brasil`;
        
        try {
          // Identify the application to comply with Nominatim's policy
          const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fullAddress)}&limit=1&addressdetails=1`;
          
          const response = await fetch(url, {
            headers: {
              'Accept': 'application/json',
            }
          });
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const data = await response.json();

          if (data && data.length > 0) {
            newLocations.push({
              id: pedido.id,
              lat: parseFloat(data[0].lat),
              lng: parseFloat(data[0].lon),
              label: pedido.cliente_nome,
              pedido: pedido.numero_pedido,
            });
          }
          
          // Wait 1.1s between requests to be well within the 1 req/sec limit
          if (pedidos.length > 1) {
            await new Promise((resolve) => setTimeout(resolve, 1100));
          }
        } catch (error) {
          console.error(`Error geocoding address: ${fullAddress}`, error);
        }
      }

      setLocations(newLocations);
      setIsLoading(false);
    };

    if (pedidos.length > 0) {
      geocodeAddresses();
    } else {
      setIsLoading(false);
    }
  }, [pedidos]);

  // Default center (Sāo Paulo as a fallback)
  const defaultCenter: [number, number] = locations.length > 0 
    ? [locations[0].lat, locations[0].lng] 
    : [-23.5505, -46.6333];

  if (isLoading) {
    return (
      <div style={{ height: "80vh", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5", borderRadius: "8px" }}>
        <p>Carregando mapa e endereços...</p>
      </div>
    );
  }

  return (
    <div style={{ height: "80vh", width: "100%", borderRadius: "8px", overflow: "hidden", border: "1px solid #ddd" }}>
      <MapContainer
        center={defaultCenter}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {locations.map((loc) => (
          <Marker key={loc.id} position={[loc.lat, loc.lng]}>
            <Popup>
              <strong>Pedido #{loc.pedido}</strong><br />
              {loc.label}
            </Popup>
          </Marker>
        ))}

        {locations.length > 0 && (
          <FitBounds locations={locations} />
        )}
      </MapContainer>
    </div>
  );
}
