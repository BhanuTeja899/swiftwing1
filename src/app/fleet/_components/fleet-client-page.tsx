'use client';

import { useState } from 'react';
import type { Drone } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertCircle,
  Battery,
  Bot,
  Loader2,
  Sparkles,
} from 'lucide-react';
import {
  handleDeliveryExceptions,
  type HandleDeliveryExceptionsOutput,
} from '@/ai/flows/handle-delivery-exceptions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent } from '@/components/ui/card';

const exceptionSchema = z.object({
  droneId: z.string().min(1, 'Please select a drone.'),
  issueDescription: z.string().min(10, 'Please provide a detailed description.'),
});

type ExceptionFormData = z.infer<typeof exceptionSchema>;

function getStatusBadgeVariant(status: Drone['status']) {
  switch (status) {
    case 'Idle':
      return 'secondary';
    case 'In-Flight':
      return 'default';
    case 'Charging':
      return 'outline';
    case 'Maintenance':
      return 'destructive';
    default:
      return 'secondary';
  }
}

export default function FleetClientPage({
  initialDrones,
}: {
  initialDrones: Drone[];
}) {
  const [drones] = useState(initialDrones);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<HandleDeliveryExceptionsOutput | null>(
    null
  );

  const form = useForm<ExceptionFormData>({
    resolver: zodResolver(exceptionSchema),
    defaultValues: {
      droneId: '',
      issueDescription: '',
    },
  });

  async function onExceptionSubmit(values: ExceptionFormData) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const selectedDrone = drones.find((d) => d.id === values.droneId);
    if (!selectedDrone) {
      setError('Selected drone not found.');
      setIsLoading(false);
      return;
    }

    try {
      const aiResult = await handleDeliveryExceptions({
        droneId: values.droneId,
        currentRoute: `From ${selectedDrone.location} to destination.`,
        issueDescription: values.issueDescription,
        fleetStatus: drones
          .map((d) => `${d.id}: ${d.status} at ${d.location}`)
          .join('\n'),
      });
      setResult(aiResult);
    } catch (e) {
      setError('Failed to handle exception. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <div className="space-y-4">
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Drone ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Battery</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Maintenance Due</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {drones.map((drone) => (
              <TableRow key={drone.id}>
                <TableCell className="font-medium">{drone.id}</TableCell>
                <TableCell>
                  <Badge variant={getStatusBadgeVariant(drone.status)}>
                    {drone.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Battery className="h-4 w-4 text-muted-foreground" />
                    <span>{drone.battery}%</span>
                  </div>
                </TableCell>
                <TableCell>{drone.location}</TableCell>
                <TableCell>{drone.maintenanceDue}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="destructive">
            <AlertCircle className="mr-2 h-4 w-4" />
            Report an Issue
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>AI-Powered Exception Handling</DialogTitle>
            <DialogDescription>
              Report a delivery issue. Our AI will analyze the situation and
              suggest a resolution.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {!result ? (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onExceptionSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="droneId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Drone with Issue</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a drone" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {drones
                              .filter((d) => d.status === 'In-Flight')
                              .map((drone) => (
                                <SelectItem key={drone.id} value={drone.id}>
                                  {drone.id} - {drone.model}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="issueDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Issue Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., Critical battery warning, rotor malfunction, unexpected airspace hazard..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Bot className="mr-2 h-4 w-4" />
                      )}
                      Get AI Solution
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            ) : (
              <div className="space-y-4">
                <Alert variant="default" className="bg-secondary">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <AlertTitle>AI Resolution Proposal</AlertTitle>
                  <AlertDescription>
                    The issue has been assessed and a recovery plan is ready.
                  </AlertDescription>
                </Alert>
                <Card>
                  <CardContent className="space-y-4 pt-6">
                    <div>
                      <h4 className="font-semibold">Issue Resolution</h4>
                      <p className="text-muted-foreground">
                        {result.issueResolution}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Rerouted Drone ID</h4>
                      <p className="text-muted-foreground">
                        {result.reroutedDroneId}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Alternative Route</h4>
                      <p className="text-muted-foreground">
                        {result.alternativeRoute}
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button
                      onClick={() => {
                        setResult(null);
                        form.reset();
                      }}
                    >
                      Close
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </div>
            )}
            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
