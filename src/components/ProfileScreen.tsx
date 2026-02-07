import { motion } from "motion/react";
import {
  User,
  Heart,
  Clock,
  Settings,
  HelpCircle,
  Shield,
  LogOut,
  ChevronRight,
  Moon,
  Sun
} from "lucide-react";

interface ProfileScreenProps {
  userName: string;
  userPhone: string;
  isDark: boolean;
  onThemeToggle: () => void;
  onLogout: () => void;
  onNavigate: (section: "saved" | "history" | "edit") => void;
}

export function ProfileScreen({
  userName,
  userPhone,
  isDark,
  onThemeToggle,
  onLogout,
  onNavigate
}: ProfileScreenProps) {
  const menuSections = [
    {
      title: "My Activity",
      items: [
        { icon: Heart, label: "Saved Properties", action: () => onNavigate("saved"), count: 12 },
        { icon: Clock, label: "Viewing History", action: () => onNavigate("history"), count: 8 }
      ]
    },
    {
      title: "Preferences",
      items: [
        {
          icon: isDark ? Sun : Moon,
          label: "Dark Mode",
          action: onThemeToggle,
          toggle: true,
          value: isDark
        }
      ]
    },
    {
      title: "Account",
      items: [
        { icon: Settings, label: "Settings", action: () => {} },
        { icon: Shield, label: "Privacy Policy", action: () => {} },
        { icon: HelpCircle, label: "Help & Support", action: () => {} }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 mb-6 text-white">
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl cursor-pointer"
            >
              {userName.charAt(0)}
            </motion.div>
            <div className="flex-1">
              <h3 className="text-white mb-1">{userName}</h3>
              <p className="text-white/80">{userPhone}</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate("edit")}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <Settings className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-white/80 text-sm mb-1">Properties Viewed</p>
              <p className="text-2xl">24</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-white/80 text-sm mb-1">Active Bookings</p>
              <p className="text-2xl">3</p>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            <h4 className="mb-3 px-2">{section.title}</h4>
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={itemIndex}
                    whileTap={{ scale: 0.98 }}
                    onClick={item.action}
                    className={`w-full flex items-center gap-4 p-4 hover:bg-background transition-colors ${
                      itemIndex < section.items.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.count !== undefined && (
                      <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-sm">
                        {item.count}
                      </span>
                    )}
                    {item.toggle ? (
                      <button
                        className={`relative w-14 h-8 rounded-full transition-colors ${
                          item.value ? "bg-primary" : "bg-gray-300"
                        }`}
                      >
                        <motion.div
                          animate={{ x: item.value ? 26 : 2 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-custom-md"
                        />
                      </button>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-text-secondary" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-error/10 text-error hover:bg-error/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </motion.button>

        {/* App Version */}
        <p className="text-center text-text-muted text-sm mt-6">
          HomeFind v1.0.0
        </p>
      </div>
    </div>
  );
}
