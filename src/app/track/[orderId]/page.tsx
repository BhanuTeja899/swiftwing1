import { notFound } from 'next/navigation';
import { deliveries } from '@/lib/data';
import TrackingClientPage from './_components/tracking-client-page';

export default function TrackingPage({
  params,
}: {
  params: { orderId: string };
}) {
  const delivery = deliveries.find(
    (d) => d.orderId.toLowerCase() === params.orderId.toLowerCase()
  );

  if (!delivery) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Track Delivery: #{params.orderId.toUpperCase()}
        </h1>
        <p className="text-lg text-muted-foreground">
          Real-time status of your delivery from{' '}
          <span className="font-semibold text-foreground">{delivery.startLocation}</span> to{' '}
          <span className="font-semibold text-foreground">{delivery.endLocation}</span>.
        </p>
      </div>

      <TrackingClientPage delivery={delivery} />
    </div>
  );
}
