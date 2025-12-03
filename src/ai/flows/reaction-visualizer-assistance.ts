'use server';

/**
 * @fileOverview This file defines a Genkit flow to assist in visualizing chemical reactions by determining the most appropriate visual representation using an LLM.
 *
 * - reactionVisualizerAssistance - A function that takes a chemical reaction and returns the suggested visualization type.
 * - ReactionVisualizerInput - The input type for the reactionVisualizerAssistance function.
 * - ReactionVisualizerOutput - The return type for the reactionVisualizerAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReactionVisualizerInputSchema = z.object({
  reaction: z.string().describe('The chemical reaction to visualize.'),
});
export type ReactionVisualizerInput = z.infer<typeof ReactionVisualizerInputSchema>;

const ReactionVisualizerOutputSchema = z.object({
  visualizationType: z
    .enum(['3D animation', '2D diagram', 'particle simulation', 'textual description'])
    .describe(
      'The suggested visualization type for the chemical reaction.  If none of these types are appropriate return textual description.'
    ),
  reasoning: z.string().describe('The reasoning behind the suggested visualization type.'),
});
export type ReactionVisualizerOutput = z.infer<typeof ReactionVisualizerOutputSchema>;

export async function reactionVisualizerAssistance(
  input: ReactionVisualizerInput
): Promise<ReactionVisualizerOutput> {
  return reactionVisualizerFlow(input);
}

const reactionVisualizerPrompt = ai.definePrompt({
  name: 'reactionVisualizerPrompt',
  input: {schema: ReactionVisualizerInputSchema},
  output: {schema: ReactionVisualizerOutputSchema},
  prompt: `Given the following chemical reaction: {{{reaction}}}, determine the most appropriate visualization type from the following options: "3D animation", "2D diagram", "particle simulation", or "textual description". Explain your reasoning for selecting the visualization type. If none of the visualization types seem appropriate, return "textual description".`,
});

const reactionVisualizerFlow = ai.defineFlow(
  {
    name: 'reactionVisualizerFlow',
    inputSchema: ReactionVisualizerInputSchema,
    outputSchema: ReactionVisualizerOutputSchema,
  },
  async input => {
    const {output} = await reactionVisualizerPrompt(input);
    return output!;
  }
);
