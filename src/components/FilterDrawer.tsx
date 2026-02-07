import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Button } from "./Button";
import { useState } from "react";

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
}

export interface FilterState {
  priceRange: [number, number];
  propertyTypes: string[];
  bedrooms: number[];
  furnished: boolean;
  shortStay: boolean;
  longTerm: boolean;
  verifiedOnly: boolean;
}

const propertyTypes = ["House", "Apartment", "Studio", "Villa", "Condo"];
const bedroomOptions = [1, 2, 3, 4, 5];

export function FilterDrawer({ isOpen, onClose, onApply }: FilterDrawerProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 5000000],
    propertyTypes: [],
    bedrooms: [],
    furnished: false,
    shortStay: false,
    longTerm: false,
    verifiedOnly: false
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      priceRange: [0, 5000000],
      propertyTypes: [],
      bedrooms: [],
      furnished: false,
      shortStay: false,
      longTerm: false,
      verifiedOnly: false
    });
  };

  const togglePropertyType = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(type)
        ? prev.propertyTypes.filter((t) => t !== type)
        : [...prev.propertyTypes, type]
    }));
  };

  const toggleBedroom = (count: number) => {
    setFilters((prev) => ({
      ...prev,
      bedrooms: prev.bedrooms.includes(count)
        ? prev.bedrooms.filter((b) => b !== count)
        : [...prev.bedrooms, count]
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-secondary/40 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface shadow-custom-xl z-50 overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3>Filters</h3>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <label className="block mb-3">Price Range (TSh)</label>
                <div className="flex gap-4 mb-3">
                  <input
                    type="number"
                    value={filters.priceRange[0]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [Number(e.target.value), prev.priceRange[1]]
                      }))
                    }
                    className="flex-1 px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Min"
                  />
                  <input
                    type="number"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [prev.priceRange[0], Number(e.target.value)]
                      }))
                    }
                    className="flex-1 px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Max"
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="10000000"
                  step="100000"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceRange: [prev.priceRange[0], Number(e.target.value)]
                    }))
                  }
                  className="w-full"
                />
              </div>

              {/* Property Type */}
              <div className="mb-8">
                <label className="block mb-3">Property Type</label>
                <div className="flex flex-wrap gap-2">
                  {propertyTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => togglePropertyType(type)}
                      className={`px-4 py-2 rounded-full border transition-all ${
                        filters.propertyTypes.includes(type)
                          ? "bg-primary text-white border-primary"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bedrooms */}
              <div className="mb-8">
                <label className="block mb-3">Bedrooms</label>
                <div className="flex gap-2">
                  {bedroomOptions.map((count) => (
                    <button
                      key={count}
                      onClick={() => toggleBedroom(count)}
                      className={`w-12 h-12 rounded-full border transition-all ${
                        filters.bedrooms.includes(count)
                          ? "bg-primary text-white border-primary"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <label>Furnished</label>
                  <button
                    onClick={() => setFilters((prev) => ({ ...prev, furnished: !prev.furnished }))}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      filters.furnished ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    <motion.div
                      animate={{ x: filters.furnished ? 26 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <label>Short Stay</label>
                  <button
                    onClick={() => setFilters((prev) => ({ ...prev, shortStay: !prev.shortStay }))}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      filters.shortStay ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    <motion.div
                      animate={{ x: filters.shortStay ? 26 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <label>Long Term</label>
                  <button
                    onClick={() => setFilters((prev) => ({ ...prev, longTerm: !prev.longTerm }))}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      filters.longTerm ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    <motion.div
                      animate={{ x: filters.longTerm ? 26 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <label>Verified Listings Only</label>
                  <button
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, verifiedOnly: !prev.verifiedOnly }))
                    }
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      filters.verifiedOnly ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    <motion.div
                      animate={{ x: filters.verifiedOnly ? 26 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                    />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleReset} className="flex-1">
                  Reset
                </Button>
                <Button onClick={handleApply} className="flex-1">
                  Apply Filters
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
