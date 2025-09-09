'use server';

/**
 * @fileOverview An AI agent that recommends similar properties based on a viewed listing.
 *
 * - recommendSimilarProperties - A function that handles the recommendation process.
 * - RecommendSimilarPropertiesInput - The input type for the recommendSimilarProperties function.
 * - RecommendSimilarPropertiesOutput - The return type for the recommendSimilarProperties function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSimilarPropertiesInputSchema = z.object({
  listingDescription: z
    .string()
    .describe('The detailed description of the viewed property listing.'),
  userPreferences: z
    .string()
    .describe('The user\u2019s stated preferences for property features.'),
});
export type RecommendSimilarPropertiesInput = z.infer<
  typeof RecommendSimilarPropertiesInputSchema
>;

const RecommendSimilarPropertiesOutputSchema = z.object({
  propertyRecommendations: z.array(z.string()).describe(
    'A list of descriptions of similar properties, based on the viewed listing and user preferences.'
  ),
});
export type RecommendSimilarPropertiesOutput = z.infer<
  typeof RecommendSimilarPropertiesOutputSchema
>;

export async function recommendSimilarProperties(
  input: RecommendSimilarPropertiesInput
): Promise<RecommendSimilarPropertiesOutput> {
  return recommendSimilarPropertiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSimilarPropertiesPrompt',
  input: {schema: RecommendSimilarPropertiesInputSchema},
  output: {schema: RecommendSimilarPropertiesOutputSchema},
  prompt: `You are an expert real estate agent, skilled at finding properties that match your clients\' needs and preferences.

  Based on the following viewed listing description and the user's stated preferences, recommend several similar properties.

  Viewed Listing Description: {{{listingDescription}}}
  User Preferences: {{{userPreferences}}}

  Provide a list of similar property descriptions that the user might be interested in.  Make sure the properties are similar to both the description and the user preferences.
  `,
});

const recommendSimilarPropertiesFlow = ai.defineFlow(
  {
    name: 'recommendSimilarPropertiesFlow',
    inputSchema: RecommendSimilarPropertiesInputSchema,
    outputSchema: RecommendSimilarPropertiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
