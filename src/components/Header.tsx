import { ArrowLeft, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showThemeToggle?: boolean;
  onThemeToggle?: () => void;
  isDark?: boolean;
  transparent?: boolean;
}

export function Header({
  title,
  showBack = false,
  onBack,
  showThemeToggle = false,
  onThemeToggle,
  isDark = false,
  transparent = false
}: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-30 ${
        transparent ? "bg-transparent" : "bg-surface/80 backdrop-blur-lg border-b border-border"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          )}
          {title && <h3>{title}</h3>}
        </div>

        {showThemeToggle && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>
        )}
      </div>
    </header>
  );
}
