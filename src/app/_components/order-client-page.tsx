'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Clock,
  Rocket,
  ArrowRight,
  Loader2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import {
  optimizeDeliveryRoutes,
  type OptimizeDeliveryRoutesOutput,
} from '@/ai/flows/optimize-delivery-routes';
import Link from 'next/link';
import { fleetData } from '@/lib/data';

const formSchema = z.object({
  startLocation: z.string().min(1, 'Start location is required.'),
  endLocation: z.string().min(1, 'End location is required.'),
  currentWeather: z.string().min(1, 'Weather is required.'),
  trafficConditions: z.string().min(1, 'Traffic conditions are required.'),
  airspaceRestrictions: z.string().min(1, 'Airspace restrictions are required.'),
});

type FormData = z.infer<typeof formSchema>;

export default function OrderClientPage() {
  const [result, setResult] = useState<OptimizeDeliveryRoutesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startLocation: 'Warehouse A, 1000 AI Way, Tech City',
      endLocation: 'Customer B, 2500 ML Drive, Innovation Park',
      currentWeather: 'Clear, Wind 5 mph SW',
      trafficConditions: 'Light',
      airspaceRestrictions: 'None below 400ft',
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const aiResult = await optimizeDeliveryRoutes({
        ...values,
        fleetData: JSON.stringify(fleetData),
      });
      setResult(aiResult);
    } catch (e) {
      setError('Failed to optimize route. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="startLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Warehouse A" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="endLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 123 Main St" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="currentWeather"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Weather</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Clear, Wind 10 mph N" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="trafficConditions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Traffic Conditions</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Light, no closures" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="airspaceRestrictions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Airspace Restrictions</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., None below 400ft" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Optimize Route
          </Button>
        </form>
      </Form>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">AI Optimized Route</h3>
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <div className="flex items-center space-x-2">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-32" />
                </CardFooter>
              </Card>
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-card to-secondary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <span>Route Proposal</span>
                  </CardTitle>
                  <CardDescription>
                    AI-generated optimal route for your delivery.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Optimized Route:</h4>
                    <p className="text-muted-foreground">{result.optimizedRoute}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start space-x-2">
                      <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="font-semibold">Est. Time</p>
                        <p className="text-muted-foreground">
                          {result.estimatedDeliveryTime}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild>
                    <Link href="/track/SWD-83K42">
                      Confirm & Track Order <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
