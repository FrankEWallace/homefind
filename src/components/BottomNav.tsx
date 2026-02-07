import { Home, Search, Heart, MessageCircle, User } from "lucide-react";
import { motion } from "motion/react";

interface BottomNavProps {
  active: "home" | "search" | "favorites" | "chat" | "profile";
  onNavigate: (screen: "home" | "search" | "favorites" | "chat" | "profile") => void;
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: "home" as const, icon: Home, label: "Home" },
    { id: "search" as const, icon: Search, label: "Search" },
    { id: "favorites" as const, icon: Heart, label: "Saved" },
    { id: "chat" as const, icon: MessageCircle, label: "Chat" },
    { id: "profile" as const, icon: User, label: "Profile" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-40">
      <div className="max-w-7xl mx-auto px-2 h-20 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors relative"
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon
                className={`w-6 h-6 relative z-10 ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`}
              />
              <span
                className={`text-xs relative z-10 ${
                  isActive ? "text-primary" : "text-text-secondary"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
