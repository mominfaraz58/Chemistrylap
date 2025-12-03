'use server';

import {
  reactionVisualizerAssistance,
  type ReactionVisualizerInput,
  type ReactionVisualizerOutput,
} from '@/ai/flows/reaction-visualizer-assistance';
import { z } from 'zod';

const ReactionSchema = z.object({
  reaction: z.string().min(3, "Reaction must be at least 3 characters long."),
});

export async function getVisualizationSuggestion(
  input: ReactionVisualizerInput
): Promise<{ data?: ReactionVisualizerOutput, error?: string }> {
  const validation = ReactionSchema.safeParse(input);
  if (!validation.success) {
    return { error: validation.error.errors.map(e => e.message).join(', ') };
  }

  try {
    const result = await reactionVisualizerAssistance(validation.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while processing the reaction.' };
  }
}
