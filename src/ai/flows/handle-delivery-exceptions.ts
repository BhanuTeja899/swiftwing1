'use server';

/**
 * @fileOverview Handles delivery exceptions by monitoring for potential issues and determining alternative routes.
 *
 * - handleDeliveryExceptions - A function that handles the delivery exception process.
 * - HandleDeliveryExceptionsInput - The input type for the handleDeliveryExceptions function.
 * - HandleDeliveryExceptionsOutput - The return type for the handleDeliveryExceptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HandleDeliveryExceptionsInputSchema = z.object({
  droneId: z.string().describe('The ID of the drone experiencing the issue.'),
  currentRoute: z.string().describe('The current delivery route of the drone.'),
  issueDescription: z.string().describe('A description of the issue encountered (e.g., component failure, airspace hazard).'),
  fleetStatus: z.string().describe('The current status of the entire drone fleet.'),
});
export type HandleDeliveryExceptionsInput = z.infer<typeof HandleDeliveryExceptionsInputSchema>;

const HandleDeliveryExceptionsOutputSchema = z.object({
  alternativeRoute: z.string().describe('The alternative delivery route determined by the AI.'),
  reroutedDroneId: z.string().describe('The ID of the drone assigned to the alternative route.'),
  issueResolution: z.string().describe('A description of how the issue was resolved or is being addressed.'),
});
export type HandleDeliveryExceptionsOutput = z.infer<typeof HandleDeliveryExceptionsOutputSchema>;

export async function handleDeliveryExceptions(input: HandleDeliveryExceptionsInput): Promise<HandleDeliveryExceptionsOutput> {
  return handleDeliveryExceptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'handleDeliveryExceptionsPrompt',
  input: {schema: HandleDeliveryExceptionsInputSchema},
  output: {schema: HandleDeliveryExceptionsOutputSchema},
  prompt: `You are an AI assistant designed to handle exceptions during drone deliveries.

  A drone has encountered an issue during its delivery route. Your task is to determine an alternative route using another available drone from the fleet, providing a resolution for the issue.

  Drone ID: {{{droneId}}}
  Current Route: {{{currentRoute}}}
  Issue Description: {{{issueDescription}}}
  Fleet Status: {{{fleetStatus}}}

  Based on the information provided, determine the most efficient alternative route, assign an available drone to that route, and describe how the initial issue is being resolved.

  Ensure that the alternative route takes into consideration the issue encountered by the initial drone and any potential impact on the delivery schedule.

  Output the alternative route, the ID of the rerouted drone, and a description of how the issue is being resolved.
`,
});

const handleDeliveryExceptionsFlow = ai.defineFlow(
  {
    name: 'handleDeliveryExceptionsFlow',
    inputSchema: HandleDeliveryExceptionsInputSchema,
    outputSchema: HandleDeliveryExceptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
