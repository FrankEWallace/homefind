import { motion } from "motion/react";
import {
  Heart,
  MapPin,
  Bed,
  Bath,
  Square,
  Wifi,
  Car,
  Wind,
  Tv,
  Droplet,
  Shield,
  Calendar
} from "lucide-react";
import { ImageCarousel } from "./ImageCarousel";
import { Button } from "./Button";
import { useState } from "react";

interface PropertyDetailsScreenProps {
  propertyId: string;
  onBack: () => void;
  onRequestViewing: () => void;
}

const propertyData = {
  id: "1",
  images: [
    "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQwOTg3OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVufGVufDF8fHx8MTc2NDE0NTA4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1611095459865-47682ae3c41c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2NDE3NDc1OXww&ixlib=rb-4.1.0&q=80&w=1080"
  ],
  title: "Modern Apartment in Masaki",
  location: "Masaki, Dar es Salaam",
  price: 1500000,
  period: "month",
  bedrooms: 3,
  bathrooms: 2,
  sqft: 1200,
  rating: 4.8,
  verified: true,
  status: "available" as const,
  description:
    "Beautiful modern apartment located in the heart of Masaki. This spacious 3-bedroom unit features contemporary design, high-quality finishes, and breathtaking views. Perfect for families or professionals seeking comfort and convenience.",
  amenities: [
    { icon: Wifi, label: "High-Speed WiFi" },
    { icon: Car, label: "Parking Space" },
    { icon: Wind, label: "Air Conditioning" },
    { icon: Tv, label: "Cable TV" },
    { icon: Droplet, label: "Water 24/7" },
    { icon: Shield, label: "Security" }
  ],
  agent: {
    name: "John Mwamba",
    phone: "+255 712 345 678",
    verified: true
  }
};

const statusColors = {
  available: "bg-success",
  reserved: "bg-accent",
  taken: "bg-error"
};

const statusLabels = {
  available: "Available",
  reserved: "Reserved",
  taken: "Taken"
};

export function PropertyDetailsScreen({
  propertyId,
  onBack,
  onRequestViewing
}: PropertyDetailsScreenProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="pb-24">
      {/* Image Carousel */}
      <div className="px-4 pt-4">
        <ImageCarousel images={propertyData.images} alt={propertyData.title} />
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed top-6 left-4 right-4 flex items-center justify-between z-20 max-w-7xl mx-auto">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-12 h-12 rounded-full bg-white shadow-custom-lg flex items-center justify-center"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsFavorite(!isFavorite)}
          className="w-12 h-12 rounded-full bg-white shadow-custom-lg flex items-center justify-center"
        >
          <Heart
            className={`w-5 h-5 ${isFavorite ? "fill-error text-error" : "text-text-secondary"}`}
          />
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6">
        {/* Status & Price */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div
              className={`inline-block ${statusColors[propertyData.status]} text-white px-3 py-1 rounded-full text-sm mb-3`}
            >
              {statusLabels[propertyData.status]}
            </div>
            <h2 className="mb-2">{propertyData.title}</h2>
            <div className="flex items-center gap-2 text-text-secondary">
              <MapPin className="w-4 h-4" />
              <span>{propertyData.location}</span>
            </div>
          </div>
        </div>

        {/* Price Card */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 mb-6">
          <div className="flex items-end gap-2">
            <span className="font-mono text-3xl text-primary">
              TSh {propertyData.price.toLocaleString()}
            </span>
            <span className="text-text-secondary mb-1">/{propertyData.period}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-surface rounded-xl p-4 border border-border">
            <Bed className="w-5 h-5 text-primary mb-2" />
            <p className="text-text-secondary text-sm mb-1">Bedrooms</p>
            <p>{propertyData.bedrooms}</p>
          </div>
          <div className="bg-surface rounded-xl p-4 border border-border">
            <Bath className="w-5 h-5 text-primary mb-2" />
            <p className="text-text-secondary text-sm mb-1">Bathrooms</p>
            <p>{propertyData.bathrooms}</p>
          </div>
          <div className="bg-surface rounded-xl p-4 border border-border">
            <Square className="w-5 h-5 text-primary mb-2" />
            <p className="text-text-secondary text-sm mb-1">Sq. Feet</p>
            <p>{propertyData.sqft}</p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="mb-3">Description</h3>
          <p className="text-text-secondary leading-relaxed">{propertyData.description}</p>
        </div>

        {/* Amenities */}
        <div className="mb-6">
          <h3 className="mb-3">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {propertyData.amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-surface rounded-xl p-3 border border-border"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm">{amenity.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Agent Info */}
        <div className="bg-surface rounded-2xl p-4 border border-border mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
              {propertyData.agent.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4>{propertyData.agent.name}</h4>
                {propertyData.agent.verified && (
                  <Shield className="w-4 h-4 text-success" />
                )}
              </div>
              <p className="text-text-secondary text-sm">Property Agent</p>
            </div>
            <a
              href={`tel:${propertyData.agent.phone}`}
              className="px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm"
            >
              Call
            </a>
          </div>
        </div>

        {/* Action Button */}
        {propertyData.status === "available" && (
          <Button onClick={onRequestViewing} className="w-full" size="lg">
            <Calendar className="w-5 h-5" />
            Request Viewing
          </Button>
        )}
      </div>
    </div>
  );
}
