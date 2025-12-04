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
      'The suggested visualization type for the chemical reaction. If none of these types are appropriate return textual description.'
    ),
  reasoning: z.string().describe('The reasoning behind the suggested visualization type.'),
  diagram: z.string().optional().describe('If the visualization type is "2D diagram", provide a simple SVG string that illustrates the reaction. The SVG should be clear, well-formatted, and visually represent the molecules and their transformation. Use basic shapes like circles and lines. Make the SVG responsive and viewable in a 400x300 container.'),
  description: z.string().optional().describe('If the visualization type is "textual description", provide a detailed step-by-step explanation of the chemical reaction process.'),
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
  prompt: `Given the following chemical reaction: {{{reaction}}}, determine the most appropriate visualization type from the following options: "3D animation", "2D diagram", "particle simulation", or "textual description". Explain your reasoning for selecting the visualization type.

- If you choose "2D diagram", you MUST generate a simple SVG diagram as a string in the 'diagram' field. The SVG should visually represent the molecules, using circles for atoms and lines for bonds. Label the atoms. For example, for 2H₂ + O₂ -> 2H₂O, show two H-H molecules and one O=O molecule turning into two H-O-H molecules. The SVG should be complete, valid, and responsive.
- If you choose "textual description", you MUST provide a detailed, step-by-step explanation of the reaction process in the 'description' field.
- If you choose "3D animation" or "particle simulation", you do not need to generate extra content.
- If none of the visualization types seem appropriate, return "textual description".`,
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
