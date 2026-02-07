import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Home as HomeIcon, Search, Calendar } from "lucide-react";
import { useState } from "react";
import { Button } from "./Button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: Search,
    title: "Find Your Dream Home",
    description: "Search through thousands of verified properties across Tanzania. From apartments to villas, we have it all.",
    color: "bg-primary"
  },
  {
    icon: Calendar,
    title: "Book Viewings Instantly",
    description: "Schedule property viewings with verified agents at your convenience. No hassle, no waiting.",
    color: "bg-accent"
  },
  {
    icon: HomeIcon,
    title: "Move In With Confidence",
    description: "Secure your dream home with transparent pricing and trusted agents. Your perfect home awaits.",
    color: "bg-success"
  }
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div className="fixed inset-0 bg-background">
      <div className="max-w-lg mx-auto h-full flex flex-col">
        {/* Skip Button */}
        <div className="p-4 flex justify-end">
          <button
            onClick={handleSkip}
            className="text-text-secondary hover:text-text-primary transition-colors px-4 py-2"
          >
            Skip
          </button>
        </div>

        {/* Slides */}
        <div className="flex-1 flex items-center justify-center px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className={`w-32 h-32 mx-auto mb-8 rounded-full ${slides[currentSlide].color} flex items-center justify-center shadow-custom-xl`}
              >
                {(() => {
                  const Icon = slides[currentSlide].icon;
                  return <Icon className="w-16 h-16 text-white" />;
                })()}
              </motion.div>

              <h2 className="mb-4">{slides[currentSlide].title}</h2>
              <p className="text-text-secondary max-w-sm mx-auto">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-primary w-8"
                  : "bg-gray-300 w-2"
              }`}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="p-6">
          <Button onClick={handleNext} className="w-full" size="lg">
            {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
