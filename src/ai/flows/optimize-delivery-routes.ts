'use server';

/**
 * @fileOverview An AI agent to optimize delivery routes for drones.
 *
 * - optimizeDeliveryRoutes - A function that optimizes drone delivery routes.
 * - OptimizeDeliveryRoutesInput - The input type for the optimizeDeliveryRoutes function.
 * - OptimizeDeliveryRoutesOutput - The return type for the optimizeDeliveryRoutes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeDeliveryRoutesInputSchema = z.object({
  startLocation: z.string().describe('The starting location for the drone delivery route.'),
  endLocation: z.string().describe('The destination for the drone delivery route.'),
  currentWeather: z.string().describe('The current weather conditions, including wind speed and direction, visibility, and precipitation.'),
  trafficConditions: z.string().describe('The current traffic conditions, including any road closures or congestion.'),
  airspaceRestrictions: z.string().describe('Any airspace restrictions that may affect the drone delivery route.'),
  fleetData: z.string().describe('JSON string of the entire available drone fleet data. Includes id, model, status, battery, location, and maintenance schedule for each drone.'),
});
export type OptimizeDeliveryRoutesInput = z.infer<typeof OptimizeDeliveryRoutesInputSchema>;

const OptimizeDeliveryRoutesOutputSchema = z.object({
  optimizedRoute: z.string().describe('The optimized delivery route for the drone.'),
  estimatedDeliveryTime: z.string().describe('The estimated delivery time for the drone using the optimized route.'),
});
export type OptimizeDeliveryRoutesOutput = z.infer<typeof OptimizeDeliveryRoutesOutputSchema>;

export async function optimizeDeliveryRoutes(input: OptimizeDeliveryRoutesInput): Promise<OptimizeDeliveryRoutesOutput> {
  return optimizeDeliveryRoutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeDeliveryRoutesPrompt',
  input: {schema: OptimizeDeliveryRoutesInputSchema},
  output: {schema: OptimizeDeliveryRoutesOutputSchema},
  prompt: `You are an expert in optimizing delivery routes for drones. Given the following information, please provide the most efficient and safe delivery route.

Start Location: {{{startLocation}}}
End Location: {{{endLocation}}}
Current Weather Conditions: {{{currentWeather}}}
Traffic Conditions: {{{trafficConditions}}}
Airspace Restrictions: {{{airspaceRestrictions}}}

Consider all factors to determine the fastest and most reliable route. Return the optimized route and the estimated delivery time.

Optimize the delivery route considering weather conditions, traffic, and airspace restrictions. The drone must make it safely and efficiently to the destination.

Output the route in a way that a pilot or computer could easily follow.  Specify each step or turn explicitly.

Estimate the total travel time.
`,
});

const optimizeDeliveryRoutesFlow = ai.defineFlow(
  {
    name: 'optimizeDeliveryRoutesFlow',
    inputSchema: OptimizeDeliveryRoutesInputSchema,
    outputSchema: OptimizeDeliveryRoutesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
