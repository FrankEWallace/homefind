import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { useState } from "react";

interface SavedPropertiesScreenProps {
  onBack: () => void;
  onPropertyClick: (id: string) => void;
}

const savedProperties = [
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
    status: "available" as const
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
    status: "available" as const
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
    status: "reserved" as const
  }
];

export function SavedPropertiesScreen({ onBack, onPropertyClick }: SavedPropertiesScreenProps) {
  const [properties, setProperties] = useState(savedProperties);
  const [favorites, setFavorites] = useState<Set<string>>(
    new Set(savedProperties.map((p) => p.id))
  );

  const handleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
        // Remove from list
        setProperties((prevProps) => prevProps.filter((p) => p.id !== id));
      }
      return newFavorites;
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full hover:bg-surface flex items-center justify-center transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center">
              <Heart className="w-6 h-6 text-error fill-error" />
            </div>
            <div>
              <h2>Saved Properties</h2>
              <p className="text-text-secondary">
                {properties.length} {properties.length === 1 ? "property" : "properties"}
              </p>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties.map((property) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <PropertyCard
                  {...property}
                  isFavorite={favorites.has(property.id)}
                  onFavorite={handleFavorite}
                  onClick={onPropertyClick}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-background flex items-center justify-center">
              <Heart className="w-10 h-10 text-text-muted" />
            </div>
            <h3 className="mb-2">No Saved Properties</h3>
            <p className="text-text-secondary mb-6">
              Start saving properties to view them here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
