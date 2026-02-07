import { motion } from "motion/react";
import { Calendar, Clock, MapPin, User, Phone, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Button } from "./Button";

interface AppointmentsScreenProps {
  onBack: () => void;
  isAgent?: boolean;
}

interface Appointment {
  id: string;
  propertyTitle: string;
  propertyLocation: string;
  propertyImage: string;
  date: string;
  time: string;
  agentName: string;
  agentPhone: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
}

const appointments: Appointment[] = [
  {
    id: "1",
    propertyTitle: "Modern Apartment in Masaki",
    propertyLocation: "Masaki, Dar es Salaam",
    propertyImage:
      "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQwOTg3OTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "2025-11-28",
    time: "2:00 PM",
    agentName: "John Mwamba",
    agentPhone: "+255 712 345 678",
    status: "confirmed"
  },
  {
    id: "2",
    propertyTitle: "Luxury Villa with Sea View",
    propertyLocation: "Mikocheni, Dar es Salaam",
    propertyImage:
      "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NDA5MDgyMXww&ixlib=rb-4.1.0&q=80&w=1080",
    date: "2025-11-29",
    time: "10:00 AM",
    agentName: "Sarah Kimaro",
    agentPhone: "+255 713 456 789",
    status: "pending"
  },
  {
    id: "3",
    propertyTitle: "Villa with Private Pool",
    propertyLocation: "Oysterbay, Dar es Salaam",
    propertyImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMHdpdGglMjBwb29sfGVufDF8fHx8MTc2NDE3OTE0NHww&ixlib=rb-4.1.0&q=80&w=1080",
    date: "2025-11-25",
    time: "3:00 PM",
    agentName: "John Mwamba",
    agentPhone: "+255 712 345 678",
    status: "completed"
  }
];

const statusConfig = {
  pending: {
    icon: AlertCircle,
    color: "text-accent",
    bg: "bg-accent/10",
    label: "Pending"
  },
  confirmed: {
    icon: CheckCircle2,
    color: "text-success",
    bg: "bg-success/10",
    label: "Confirmed"
  },
  cancelled: {
    icon: XCircle,
    color: "text-error",
    bg: "bg-error/10",
    label: "Cancelled"
  },
  completed: {
    icon: CheckCircle2,
    color: "text-text-muted",
    bg: "bg-background",
    label: "Completed"
  }
};

export function AppointmentsScreen({ onBack, isAgent = false }: AppointmentsScreenProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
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
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2>{isAgent ? "Appointments" : "Your Viewings"}</h2>
              <p className="text-text-secondary">{appointments.length} scheduled</p>
            </div>
          </div>
        </div>

        {/* Appointments List */}
        <div className="space-y-4">
          {appointments.map((appointment) => {
            const StatusIcon = statusConfig[appointment.status].icon;

            return (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-2xl border border-border overflow-hidden"
              >
                <div className="flex gap-4 p-4">
                  {/* Property Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-200">
                    <img
                      src={appointment.propertyImage}
                      alt={appointment.propertyTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="line-clamp-1">{appointment.propertyTitle}</h4>
                      <div
                        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs flex-shrink-0 ${statusConfig[appointment.status].bg} ${statusConfig[appointment.status].color}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig[appointment.status].label}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="line-clamp-1">{appointment.propertyLocation}</span>
                    </div>

                    <div className="flex items-center gap-4 text-text-secondary text-sm mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(appointment.date)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{appointment.time}</span>
                      </div>
                    </div>

                    {/* Agent Info */}
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs">
                        {appointment.agentName.charAt(0)}
                      </div>
                      <span className="text-text-secondary">{appointment.agentName}</span>
                      <a
                        href={`tel:${appointment.agentPhone}`}
                        className="ml-auto flex items-center gap-1 text-primary hover:opacity-80 transition-opacity"
                      >
                        <Phone className="w-4 h-4" />
                        Call
                      </a>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                {appointment.status === "pending" && (
                  <div className="border-t border-border p-4 flex gap-3">
                    <Button variant="outline" size="sm" className="flex-1">
                      Cancel
                    </Button>
                    {isAgent && (
                      <Button size="sm" className="flex-1">
                        Confirm
                      </Button>
                    )}
                  </div>
                )}

                {appointment.status === "confirmed" && (
                  <div className="border-t border-border p-4">
                    <Button variant="outline" size="sm" className="w-full">
                      Reschedule
                    </Button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-background flex items-center justify-center">
              <Calendar className="w-10 h-10 text-text-muted" />
            </div>
            <h3 className="mb-2">No Appointments</h3>
            <p className="text-text-secondary mb-6">
              {isAgent
                ? "No appointments scheduled yet"
                : "You haven't scheduled any viewings yet"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
