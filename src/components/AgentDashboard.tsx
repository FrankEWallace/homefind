import { motion } from "motion/react";
import { Plus, Home, Calendar, MessageSquare, TrendingUp } from "lucide-react";
import { Button } from "./Button";
import { PropertyCard } from "./PropertyCard";

interface AgentDashboardProps {
  onAddProperty: () => void;
  onPropertyClick: (id: string) => void;
  onViewAppointments: () => void;
}

const agentProperties = [
  {
    id: "1",
    images: [
      "https://images.unsplash.com/photo-1594873604892-b599f847e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQwOTg3OTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Modern Apartment in Masaki",
    location: "Masaki, Dar es Salaam",
    price: 1500000,
    period: "month" as const,
    bedrooms: 3,
    rating: 4.8,
    verified: true,
    status: "available" as const
  },
  {
    id: "2",
    images: [
      "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NDA5MDgyMXww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Luxury Villa with Sea View",
    location: "Mikocheni, Dar es Salaam",
    price: 3500000,
    period: "month" as const,
    bedrooms: 5,
    rating: 4.9,
    verified: true,
    status: "reserved" as const
  },
  {
    id: "3",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMHdpdGglMjBwb29sfGVufDF8fHx8MTc2NDE3OTE0NHww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    title: "Villa with Private Pool",
    location: "Oysterbay, Dar es Salaam",
    price: 4200000,
    period: "month" as const,
    bedrooms: 4,
    rating: 4.9,
    verified: true,
    status: "taken" as const
  }
];

export function AgentDashboard({
  onAddProperty,
  onPropertyClick,
  onViewAppointments
}: AgentDashboardProps) {
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="mb-2">Agent Dashboard</h2>
          <p className="text-text-secondary">Manage your properties and appointments</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Home className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl">12</span>
            </div>
            <p className="text-text-secondary">Total Properties</p>
          </div>

          <div className="bg-surface rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <span className="text-2xl">8</span>
            </div>
            <p className="text-text-secondary">Available</p>
          </div>

          <div className="bg-surface rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <span className="text-2xl">5</span>
            </div>
            <p className="text-text-secondary">Appointments</p>
          </div>

          <div className="bg-surface rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-error" />
              </div>
              <span className="text-2xl">3</span>
            </div>
            <p className="text-text-secondary">Unread Messages</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Button onClick={onAddProperty} size="lg">
            <Plus className="w-5 h-5" />
            Add New Property
          </Button>
          <Button onClick={onViewAppointments} variant="outline" size="lg">
            <Calendar className="w-5 h-5" />
            View Appointments
          </Button>
        </div>

        {/* Properties List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3>Your Properties</h3>
            <select className="px-4 py-2 rounded-full border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20">
              <option>All Status</option>
              <option>Available</option>
              <option>Reserved</option>
              <option>Taken</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentProperties.map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                onClick={onPropertyClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
