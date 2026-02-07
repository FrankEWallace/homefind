import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";

// Components
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { AuthScreen } from "./components/AuthScreen";
import { HomeScreen } from "./components/HomeScreen";
import { SearchResultsScreen } from "./components/SearchResultsScreen";
import { PropertyDetailsScreen } from "./components/PropertyDetailsScreen";
import { BookingScreen } from "./components/BookingScreen";
import { ChatScreen } from "./components/ChatScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { SavedPropertiesScreen } from "./components/SavedPropertiesScreen";
import { AppointmentsScreen } from "./components/AppointmentsScreen";
import { AgentDashboard } from "./components/AgentDashboard";
import { AddPropertyScreen } from "./components/AddPropertyScreen";
import { BottomNav } from "./components/BottomNav";
import { FilterDrawer } from "./components/FilterDrawer";
import { FAB } from "./components/Button";
import type { FilterState } from "./components/FilterDrawer";

type Screen =
  | "splash"
  | "onboarding"
  | "auth"
  | "home"
  | "search"
  | "searchResults"
  | "favorites"
  | "savedProperties"
  | "appointments"
  | "propertyDetails"
  | "booking"
  | "bookingConfirmed"
  | "chat"
  | "profile"
  | "agentDashboard"
  | "addProperty";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAgent, setIsAgent] = useState(false);
  const [userName, setUserName] = useState("Guest User");
  const [userPhone, setUserPhone] = useState("+255 712 345 678");
  const [isDark, setIsDark] = useState(false);
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [activeNav, setActiveNav] = useState<"home" | "search" | "favorites" | "chat" | "profile">("home");

  // Theme effect
  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isDark]);

  // Handlers
  const handleSplashComplete = () => {
    setCurrentScreen("onboarding");
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen("auth");
  };

  const handleAuthComplete = (phone: string) => {
    setUserPhone(phone);
    setIsAuthenticated(true);
    setCurrentScreen("home");
  };

  const handleNavigateToProperty = (id: string) => {
    setSelectedPropertyId(id);
    setCurrentScreen("propertyDetails");
  };

  const handleRequestViewing = () => {
    setCurrentScreen("booking");
  };

  const handleBookingConfirm = () => {
    setCurrentScreen("bookingConfirmed");
    setTimeout(() => {
      setCurrentScreen("home");
    }, 3000);
  };

  const handleBottomNavigation = (screen: typeof activeNav) => {
    setActiveNav(screen);
    if (screen === "home") {
      setCurrentScreen("home");
    } else if (screen === "chat") {
      setCurrentScreen("chat");
    } else if (screen === "profile") {
      setCurrentScreen("profile");
    } else if (screen === "search") {
      setCurrentScreen("searchResults");
    } else if (screen === "favorites") {
      setCurrentScreen("savedProperties");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen("auth");
  };

  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  const handleApplyFilters = (filters: FilterState) => {
    console.log("Filters applied:", filters);
    // In a real app, this would filter the property list
  };

  const handleAgentToggle = () => {
    setIsAgent(!isAgent);
    if (!isAgent) {
      setCurrentScreen("agentDashboard");
    } else {
      setCurrentScreen("home");
    }
  };

  const showBottomNav =
    isAuthenticated &&
    ![
      "splash",
      "onboarding",
      "auth",
      "propertyDetails",
      "booking",
      "chat",
      "addProperty",
      "savedProperties",
      "appointments"
    ].includes(currentScreen);

  const showChatFAB =
    isAuthenticated &&
    currentScreen === "propertyDetails";

  const handleProfileNavigate = (section: "saved" | "history" | "edit") => {
    if (section === "saved") {
      setCurrentScreen("savedProperties");
    } else if (section === "history") {
      setCurrentScreen("appointments");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {currentScreen === "splash" && (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        )}

        {currentScreen === "onboarding" && (
          <OnboardingScreen key="onboarding" onComplete={handleOnboardingComplete} />
        )}

        {currentScreen === "auth" && (
          <AuthScreen key="auth" onComplete={handleAuthComplete} />
        )}

        {currentScreen === "home" && (
          <HomeScreen
            key="home"
            onNavigateToProperty={handleNavigateToProperty}
            onFilterClick={() => setShowFilterDrawer(true)}
            userName={userName}
          />
        )}

        {currentScreen === "searchResults" && (
          <SearchResultsScreen
            key="searchResults"
            onFilterClick={() => setShowFilterDrawer(true)}
            onPropertyClick={handleNavigateToProperty}
          />
        )}

        {currentScreen === "savedProperties" && (
          <SavedPropertiesScreen
            key="savedProperties"
            onBack={() => setCurrentScreen("profile")}
            onPropertyClick={handleNavigateToProperty}
          />
        )}

        {currentScreen === "appointments" && (
          <AppointmentsScreen
            key="appointments"
            onBack={() => setCurrentScreen("profile")}
            isAgent={isAgent}
          />
        )}

        {currentScreen === "propertyDetails" && (
          <PropertyDetailsScreen
            key="propertyDetails"
            propertyId={selectedPropertyId}
            onBack={() => setCurrentScreen("home")}
            onRequestViewing={handleRequestViewing}
          />
        )}

        {currentScreen === "booking" && (
          <BookingScreen
            key="booking"
            onBack={() => setCurrentScreen("propertyDetails")}
            onConfirm={handleBookingConfirm}
            propertyTitle="Modern Apartment in Masaki"
          />
        )}

        {currentScreen === "bookingConfirmed" && (
          <div
            key="bookingConfirmed"
            className="fixed inset-0 bg-gradient-to-br from-success to-primary flex items-center justify-center"
          >
            <div className="text-center text-white px-6">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-white mb-2">Booking Confirmed!</h2>
              <p className="text-white/80">
                Your viewing has been scheduled. The agent will contact you shortly.
              </p>
            </div>
          </div>
        )}

        {currentScreen === "chat" && (
          <ChatScreen
            key="chat"
            onBack={() => {
              setCurrentScreen("home");
              setActiveNav("home");
            }}
          />
        )}

        {currentScreen === "profile" && (
          <ProfileScreen
            key="profile"
            userName={userName}
            userPhone={userPhone}
            isDark={isDark}
            onThemeToggle={handleThemeToggle}
            onLogout={handleLogout}
            onNavigate={handleProfileNavigate}
          />
        )}

        {currentScreen === "agentDashboard" && (
          <AgentDashboard
            key="agentDashboard"
            onAddProperty={() => setCurrentScreen("addProperty")}
            onPropertyClick={handleNavigateToProperty}
            onViewAppointments={() => console.log("View appointments")}
          />
        )}

        {currentScreen === "addProperty" && (
          <AddPropertyScreen
            key="addProperty"
            onBack={() => setCurrentScreen("agentDashboard")}
            onSubmit={() => setCurrentScreen("agentDashboard")}
          />
        )}
      </AnimatePresence>

      {/* Filter Drawer */}
      <FilterDrawer
        isOpen={showFilterDrawer}
        onClose={() => setShowFilterDrawer(false)}
        onApply={handleApplyFilters}
      />

      {/* Chat FAB */}
      {showChatFAB && (
        <FAB onClick={() => setCurrentScreen("chat")}>
          <MessageCircle className="w-6 h-6" />
        </FAB>
      )}

      {/* Bottom Navigation */}
      {showBottomNav && (
        <BottomNav active={activeNav} onNavigate={handleBottomNavigation} />
      )}

      {/* Developer Mode Toggle (for demo purposes) */}
      {isAuthenticated && (
        <button
          onClick={handleAgentToggle}
          className="fixed top-4 right-4 z-50 px-4 py-2 rounded-full bg-accent text-white text-sm shadow-custom-lg hover:opacity-90 transition-opacity"
        >
          {isAgent ? "Guest Mode" : "Agent Mode"}
        </button>
      )}
    </div>
  );
}