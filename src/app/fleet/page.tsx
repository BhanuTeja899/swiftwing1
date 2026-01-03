import FleetClientPage from '@/app/fleet/_components/fleet-client-page';
import { fleetData } from '@/lib/data';

export default function FleetPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Drone Fleet Management
        </h1>
        <p className="text-lg text-muted-foreground">
          Monitor and manage your fleet of delivery drones in real-time.
        </p>
      </div>
      <FleetClientPage initialDrones={fleetData} />
    </div>
  );
}
