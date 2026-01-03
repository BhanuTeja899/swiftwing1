'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { Delivery } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  CheckCircle,
  Rocket,
  Package,
  CircleDashed,
  Timer,
  Home,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const trackingSteps = [
  'Order Placed',
  'Route Optimized',
  'Drone Dispatched',
  'In Transit',
  'Delivered',
];

const mapImage = PlaceHolderImages.find((img) => img.id === 'map-background');

export default function TrackingClientPage({ delivery }: { delivery: Delivery }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [deliveryTime, setDeliveryTime] = useState<Date | null>(null);

  useEffect(() => {
    const totalDuration = 10000; // 10 seconds for demo
    const stepInterval = totalDuration / (trackingSteps.length -1);

    if (currentStep < trackingSteps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, stepInterval);
      return () => clearTimeout(timer);
    } else if (currentStep === trackingSteps.length - 1 && !deliveryTime) {
      setDeliveryTime(new Date());
    }
  }, [currentStep, deliveryTime]);

  const droneProgress = (currentStep / (trackingSteps.length - 1)) * 100;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Live Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border bg-secondary">
            {mapImage && (
              <Image
                src={mapImage.imageUrl}
                alt="Delivery map"
                fill
                className="object-cover"
                data-ai-hint={mapImage.imageHint}
              />
            )}
            <div className="absolute inset-0">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 300"
                preserveAspectRatio="none"
              >
                <path
                  d="M 50 250 C 150 250, 150 50, 350 50"
                  stroke="hsl(var(--foreground))"
                  strokeWidth="2"
                  strokeDasharray="4"
                  fill="none"
                  className="opacity-50"
                />
                <motion.path
                  d="M 50 250 C 150 250, 150 50, 350 50"
                  stroke="hsl(var(--primary))"
                  strokeWidth="3"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: droneProgress / 100 }}
                  transition={{ duration: 1, ease: 'linear' }}
                />
              </svg>
            </div>
            
            {/* Start Location */}
            <div className="absolute" style={{ left: '50px', top: '250px' }}>
              <div className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
                <div className="rounded-md bg-background/80 p-2 text-center text-xs shadow">
                  <p className='font-bold'>From</p>
                  <p>{delivery.startLocation}</p>
                </div>
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-background/80">
                    <Package className="h-5 w-5 text-foreground" />
                </div>
              </div>
            </div>

            {/* Drone Icon */}
            <motion.div
              className="absolute"
              style={{
                offsetPath: 'path("M 50 250 C 150 250, 150 50, 350 50")',
              }}
              initial={{ offsetDistance: '0%' }}
              animate={{ offsetDistance: `${droneProgress}%` }}
              transition={{ duration: 1, ease: 'linear' }}
            >
              <Rocket className="h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-primary drop-shadow-lg" />
            </motion.div>

            {/* End Location */}
            <div className="absolute" style={{ left: '350px', top: '50px' }}>
                <div className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
                    <div className="rounded-md bg-background/80 p-2 text-center text-xs shadow">
                        <p className='font-bold'>To</p>
                        <p>{delivery.endLocation}</p>
                    </div>
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-background/80">
                        <Home className="h-5 w-5 text-foreground" />
                    </div>
                </div>
            </div>

          </div>
        </CardContent>
      </Card>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {trackingSteps.map((step, index) => (
                <motion.li
                  key={step}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: index <= currentStep ? 1 : 0.5 }}
                >
                  <div>
                    {index < currentStep ? (
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    ) : index === currentStep ? (
                      <Timer className="h-6 w-6 animate-spin text-primary" style={{ animationDuration: '2s' }} />
                    ) : (
                      <CircleDashed className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  <span className={`font-medium ${index <= currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>{step}</span>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
        {deliveryTime && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-green-100 dark:bg-green-900/30 border-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                  <CheckCircle />
                  Delivery Confirmed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Your package was successfully delivered on{' '}
                  <span className="font-semibold">
                    {format(deliveryTime, 'PPP')}
                  </span>{' '}
                  at{' '}
                  <span className="font-semibold">
                    {format(deliveryTime, 'p')}
                  </span>
                  .
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
