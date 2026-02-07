import { motion } from "motion/react";
import { Calendar, Clock, User, CheckCircle2 } from "lucide-react";
import { Button } from "./Button";
import { useState } from "react";

interface BookingScreenProps {
  onBack: () => void;
  onConfirm: () => void;
  propertyTitle: string;
}

const agents = [
  { id: "1", name: "John Mwamba", avatar: "JM", available: true },
  { id: "2", name: "Sarah Kimaro", avatar: "SK", available: true },
  { id: "3", name: "David Ngowi", avatar: "DN", available: false }
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM"
];

export function BookingScreen({ onBack, onConfirm, propertyTitle }: BookingScreenProps) {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedAgent, setSelectedAgent] = useState<string>(agents[0].id);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (selectedDate && selectedTime && selectedAgent) {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setLoading(false);
      onConfirm();
    }
  };

  const isComplete = selectedDate && selectedTime && selectedAgent;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 py-6">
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
          <h2 className="mb-2">Schedule a Viewing</h2>
          <p className="text-text-secondary">{propertyTitle}</p>
        </div>

        {/* Date Selection */}
        <div className="mb-6">
          <label className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-primary" />
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3.5 rounded-xl bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        {/* Time Selection */}
        <div className="mb-6">
          <label className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-primary" />
            Select Time
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`px-4 py-3 rounded-xl border transition-all ${
                  selectedTime === time
                    ? "bg-primary text-white border-primary"
                    : "bg-surface border-border hover:border-primary"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Agent Selection */}
        <div className="mb-8">
          <label className="flex items-center gap-2 mb-3">
            <User className="w-5 h-5 text-primary" />
            Select Agent
          </label>
          <div className="space-y-2">
            {agents.map((agent) => (
              <motion.button
                key={agent.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => agent.available && setSelectedAgent(agent.id)}
                disabled={!agent.available}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  selectedAgent === agent.id
                    ? "bg-primary/5 border-primary"
                    : "bg-surface border-border hover:border-primary"
                } ${!agent.available ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div
                  className={`w-12 h-12 rounded-full ${
                    selectedAgent === agent.id
                      ? "bg-primary"
                      : "bg-gradient-to-br from-primary to-secondary"
                  } flex items-center justify-center text-white flex-shrink-0`}
                >
                  {agent.avatar}
                </div>
                <div className="flex-1 text-left">
                  <h4>{agent.name}</h4>
                  <p className="text-sm text-text-secondary">
                    {agent.available ? "Available" : "Unavailable"}
                  </p>
                </div>
                {selectedAgent === agent.id && (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Summary Card */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface rounded-2xl p-6 border border-border mb-6"
          >
            <h4 className="mb-4">Booking Summary</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Date</span>
                <span>
                  {new Date(selectedDate).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Time</span>
                <span>{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Agent</span>
                <span>{agents.find((a) => a.id === selectedAgent)?.name}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Confirm Button */}
        <Button
          onClick={handleConfirm}
          className="w-full"
          size="lg"
          loading={loading}
          disabled={!isComplete}
        >
          Confirm Booking
        </Button>
      </div>
    </div>
  );
}
