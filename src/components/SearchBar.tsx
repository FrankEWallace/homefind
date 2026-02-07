import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";

interface SearchBarProps {
  onSearch?: (value: string) => void;
  onFilterClick?: () => void;
  placeholder?: string;
  showFilters?: boolean;
}

export function SearchBar({
  onSearch,
  onFilterClick,
  placeholder = "Search location, property type...",
  showFilters = true
}: SearchBarProps) {
  return (
    <div className="w-full flex gap-2 items-center">
      <div className="flex-1 relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          placeholder={placeholder}
          onChange={(e) => onSearch?.(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 rounded-full bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-custom-sm"
        />
      </div>
      {showFilters && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onFilterClick}
          className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary transition-colors shadow-custom-sm"
        >
          <SlidersHorizontal className="w-5 h-5 text-text-secondary" />
        </motion.button>
      )}
    </div>
  );
}
