import { motion } from "motion/react";
import { Bell, MapPin, TrendingUp, Map } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { PropertyCard } from "./PropertyCard";
import { MapView, PropertyMapData } from "./MapView";
import { useState } from "react";

interface HomeScreenProps {
  onNavigateToProperty: (id: string) => void;
  onFilterClick: () => void;
  userName?: string;
}

const suggestedProperties = [
  {
    id: "1",
    images: [
      "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQwOTg3OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVufGVufDF8fHx8MTc2NDE0NTA4OXww&ixlib=rb-4.1.0&q=80&w=1080"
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
  }
];

const nearbyProperties = [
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

export function HomeScreen({ onNavigateToProperty, onFilterClick, userName = "Guest" }: HomeScreenProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showMap, setShowMap] = useState(false);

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

  // Combine all properties for map view
  const allProperties: PropertyMapData[] = [
    ...suggestedProperties,
    ...nearbyProperties
  ];

  if (showMap) {
    return (
      <MapView
        properties={allProperties}
        onPropertyClick={onNavigateToProperty}
        onClose={() => setShowMap(false)}
      />
    );
  }

  return (
    <div className="pb-24">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-primary to-secondary text-white pt-12 pb-8 px-4 rounded-b-[2rem]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-white/80 mb-1">Welcome back,</p>
              <h2 className="text-white">{userName}</h2>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowMap(true)}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
              >
                <Map className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
              </motion.button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6 text-white/90">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Dar es Salaam, Tanzania</span>
          </div>

          <SearchBar
            onFilterClick={onFilterClick}
            placeholder="Search location, property type..."
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Suggested Properties */}
        <section className="mt-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3>Suggested For You</h3>
            <button className="text-primary text-sm hover:opacity-80 transition-opacity">
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                isFavorite={favorites.has(property.id)}
                onFavorite={handleFavorite}
                onClick={onNavigateToProperty}
              />
            ))}
          </div>
        </section>

        {/* Trending Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent/10 border border-accent/30 rounded-2xl p-4 mb-6 flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="mb-1">Trending in Your Area</h4>
            <p className="text-text-secondary">
              3BR apartments in Masaki are in high demand this month
            </p>
          </div>
        </motion.div>

        {/* Nearby Properties */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3>Nearby Properties</h3>
            <button className="text-primary text-sm hover:opacity-80 transition-opacity">
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearbyProperties.map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                isFavorite={favorites.has(property.id)}
                onFavorite={handleFavorite}
                onClick={onNavigateToProperty}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}