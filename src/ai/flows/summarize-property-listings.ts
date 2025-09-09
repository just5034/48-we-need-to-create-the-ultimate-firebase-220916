// Summarize Property Listings
'use server';
/**
 * @fileOverview Summarizes property listings using Genkit.
 *
 * - summarizePropertyListings - A function that takes a property listing as input and returns a concise summary.
 * - SummarizePropertyListingsInput - The input type for the summarizePropertyListings function.
 * - SummarizePropertyListingsOutput - The return type for the summarizePropertyListings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePropertyListingsInputSchema = z.object({
  listingText: z.string().describe('The full text of the property listing.'),
});
export type SummarizePropertyListingsInput = z.infer<typeof SummarizePropertyListingsInputSchema>;

const SummarizePropertyListingsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the property listing.'),
});
export type SummarizePropertyListingsOutput = z.infer<typeof SummarizePropertyListingsOutputSchema>;

export async function summarizePropertyListings(input: SummarizePropertyListingsInput): Promise<SummarizePropertyListingsOutput> {
  return summarizePropertyListingsFlow(input);
}

const summarizePropertyListingsPrompt = ai.definePrompt({
  name: 'summarizePropertyListingsPrompt',
  input: {schema: SummarizePropertyListingsInputSchema},
  output: {schema: SummarizePropertyListingsOutputSchema},
  prompt: `Summarize the following property listing in a concise and informative way:

{{{listingText}}}`,
});

const summarizePropertyListingsFlow = ai.defineFlow(
  {
    name: 'summarizePropertyListingsFlow',
    inputSchema: SummarizePropertyListingsInputSchema,
    outputSchema: SummarizePropertyListingsOutputSchema,
  },
  async input => {
    const {output} = await summarizePropertyListingsPrompt(input);
    return output!;
  }
);
