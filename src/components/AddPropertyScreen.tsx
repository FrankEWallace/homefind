import { motion } from "motion/react";
import { Upload, X, MapPin, Home } from "lucide-react";
import { Button } from "./Button";
import { useState } from "react";

interface AddPropertyScreenProps {
  onBack: () => void;
  onSubmit: () => void;
}

export function AddPropertyScreen({ onBack, onSubmit }: AddPropertyScreenProps) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    description: "",
    propertyType: "apartment",
    furnished: false,
    shortStay: false,
    longTerm: true,
    amenities: [] as string[]
  });

  const amenitiesList = ["WiFi", "Parking", "AC", "TV", "Water 24/7", "Security", "Generator", "Pool"];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // In a real app, upload to server and get URLs
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const toggleAmenity = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    onSubmit();
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 py-6">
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
          <h2 className="mb-2">Add New Property</h2>
          <p className="text-text-secondary">Fill in the details below</p>
        </div>

        {/* Image Upload */}
        <div className="mb-6">
          <label className="block mb-3">Property Images</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {images.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden">
                <img src={image} alt={`Property ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-error text-white flex items-center justify-center shadow-custom-md"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <label className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary flex flex-col items-center justify-center cursor-pointer transition-colors bg-surface">
              <Upload className="w-8 h-8 text-text-secondary mb-2" />
              <span className="text-sm text-text-secondary">Upload</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block mb-2">Property Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Modern Apartment in Masaki"
              className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>

          <div>
            <label className="block mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Masaki, Dar es Salaam"
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Property Type</label>
            <select
              value={formData.propertyType}
              onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="studio">Studio</option>
              <option value="condo">Condo</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block mb-2">Price (TSh)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="1500000"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block mb-2">Bedrooms</label>
              <input
                type="number"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                placeholder="3"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block mb-2">Bathrooms</label>
              <input
                type="number"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                placeholder="2"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block mb-2">Sq. Feet</label>
              <input
                type="number"
                value={formData.sqft}
                onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                placeholder="1200"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your property..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
            />
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-6">
          <label className="block mb-3">Amenities</label>
          <div className="flex flex-wrap gap-2">
            {amenitiesList.map((amenity) => (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`px-4 py-2 rounded-full border transition-all ${
                  formData.amenities.includes(amenity)
                    ? "bg-primary text-white border-primary"
                    : "border-border hover:border-primary"
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>
        </div>

        {/* Rental Type */}
        <div className="mb-8">
          <label className="block mb-3">Rental Type</label>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-xl border border-border">
              <span>Furnished</span>
              <button
                onClick={() => setFormData({ ...formData, furnished: !formData.furnished })}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  formData.furnished ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <motion.div
                  animate={{ x: formData.furnished ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl border border-border">
              <span>Short Stay</span>
              <button
                onClick={() => setFormData({ ...formData, shortStay: !formData.shortStay })}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  formData.shortStay ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <motion.div
                  animate={{ x: formData.shortStay ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl border border-border">
              <span>Long Term</span>
              <button
                onClick={() => setFormData({ ...formData, longTerm: !formData.longTerm })}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  formData.longTerm ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <motion.div
                  animate={{ x: formData.longTerm ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="flex-1" size="lg">
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={loading} className="flex-1" size="lg">
            <Home className="w-5 h-5" />
            Add Property
          </Button>
        </div>
      </div>
    </div>
  );
}
