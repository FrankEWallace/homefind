import { motion } from "motion/react";
import { List, Map, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { SearchBar } from "./SearchBar";
import { PropertyCard } from "./PropertyCard";
import { MapView, PropertyMapData } from "./MapView";

interface SearchResultsScreenProps {
  onFilterClick: () => void;
  onPropertyClick: (id: string) => void;
}

const searchResults = [
  {
    id: "1",
    images: [
      "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQwOTg3OTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Modern Apartment in Masaki",
    location: "Masaki, Dar es Salaam",
    price: 1500000,
    period: "month" as const,
    bedrooms: 3,
    rating: 4.8,
    verified: true,
    status: "available" as const,
    lat: -6.7614,
    lng: 39.2695
  },
  {
    id: "2",
    images: [
      "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NDA5MDgyMXww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Luxury Villa with Sea View",
    location: "Mikocheni, Dar es Salaam",
    price: 3500000,
    period: "month" as const,
    bedrooms: 5,
    rating: 4.9,
    verified: true,
    status: "available" as const,
    lat: -6.7733,
    lng: 39.2294
  },
  {
    id: "3",
    images: [
      "https://images.unsplash.com/photo-1702014862053-946a122b920d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBhcGFydG1lbnR8ZW58MXx8fHwxNzY0MTY4OTg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Cozy Studio in City Center",
    location: "Upanga, Dar es Salaam",
    price: 650000,
    period: "month" as const,
    bedrooms: 1,
    rating: 4.5,
    verified: false,
    status: "available" as const,
    lat: -6.8024,
    lng: 39.2803
  },
  {
    id: "4",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMHdpdGglMjBwb29sfGVufDF8fHx8MTc2NDE3OTE0NHww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Villa with Private Pool",
    location: "Oysterbay, Dar es Salaam",
    price: 4200000,
    period: "month" as const,
    bedrooms: 4,
    rating: 4.9,
    verified: true,
    status: "reserved" as const,
    lat: -6.7924,
    lng: 39.2683
  },
  {
    id: "5",
    images: [
      "https://images.unsplash.com/photo-1611095459865-47682ae3c41c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2NDE3NDc1OXww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "2BR Apartment near Beach",
    location: "Kariakoo, Dar es Salaam",
    price: 950000,
    period: "month" as const,
    bedrooms: 2,
    rating: 4.6,
    verified: true,
    status: "available" as const,
    lat: -6.8183,
    lng: 39.2739
  }
];

export function SearchResultsScreen({ onFilterClick, onPropertyClick }: SearchResultsScreenProps) {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const handleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const propertiesWithCoords: PropertyMapData[] = searchResults;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-surface/80 backdrop-blur-lg border-b border-border px-4 py-4">
          <SearchBar onFilterClick={onFilterClick} />

          {/* View Toggle & Results Count */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-text-secondary">
              <span className="text-text-primary">{searchResults.length}</span> properties found
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list"
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:bg-background"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "map"
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:bg-background"
                }`}
              >
                <Map className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-6">
          {viewMode === "list" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchResults.map((property) => (
                <PropertyCard
                  key={property.id}
                  {...property}
                  isFavorite={favorites.has(property.id)}
                  onFavorite={handleFavorite}
                  onClick={onPropertyClick}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl overflow-hidden border border-border bg-surface h-[600px] relative">
              <MapView
                properties={propertiesWithCoords}
                onPropertyClick={onPropertyClick}
                initialCenter={[-6.7924, 39.2083]}
                initialZoom={12}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}