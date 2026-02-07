import { motion } from "motion/react";
import { Heart, Bed, MapPin, Star, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PropertyCardProps {
  id: string;
  images: string[];
  title: string;
  location: string;
  price: number;
  period?: "night" | "month";
  bedrooms: number;
  rating?: number;
  verified?: boolean;
  status?: "available" | "reserved" | "taken";
  onFavorite?: (id: string) => void;
  onClick?: (id: string) => void;
  isFavorite?: boolean;
}

export function PropertyCard({
  id,
  images,
  title,
  location,
  price,
  period = "month",
  bedrooms,
  rating,
  verified = false,
  status = "available",
  onFavorite,
  onClick,
  isFavorite = false
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [localFavorite, setLocalFavorite] = useState(isFavorite);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalFavorite(!localFavorite);
    onFavorite?.(id);
  };

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(index);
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

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={() => onClick?.(id)}
      className="bg-surface rounded-2xl overflow-hidden shadow-custom-md hover:shadow-custom-lg transition-all cursor-pointer"
    >
      {/* Image Carousel */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        <ImageWithFallback
          src={images[currentImageIndex]}
          alt={title}
          className="w-full h-full object-cover"
        />
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 ${statusColors[status]} text-white px-3 py-1 rounded-full text-xs`}>
          {statusLabels[status]}
        </div>

        {/* Price Tag */}
        <div className="absolute top-3 right-3 bg-secondary/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full">
          <span className="font-mono">TSh {price.toLocaleString()}</span>
          <span className="text-xs">/{period}</span>
        </div>

        {/* Favorite Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleFavorite}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${localFavorite ? "fill-error text-error" : "text-text-secondary"}`}
          />
        </motion.button>

        {/* Image Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => handleDotClick(index, e)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === currentImageIndex
                    ? "bg-white w-6"
                    : "bg-white/60 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className="flex-1 line-clamp-1">{title}</h4>
          {verified && (
            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
          )}
        </div>

        <div className="flex items-center gap-1 text-text-secondary mb-3">
          <MapPin className="w-4 h-4" />
          <p className="line-clamp-1">{location}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-text-secondary">
            <Bed className="w-4 h-4" />
            <span className="text-sm">{bedrooms} Bedrooms</span>
          </div>

          {rating && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm">{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
