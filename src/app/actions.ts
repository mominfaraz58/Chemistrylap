'use server';

import {
  reactionVisualizerAssistance,
  type ReactionVisualizerInput,
  type ReactionVisualizerOutput,
} from '@/ai/flows/reaction-visualizer-assistance';
import {
  elementChatbot,
  type ChatbotInput,
  type ChatbotResponse
} from '@/ai/flows/element-chatbot-flow';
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

const ChatbotSchema = z.object({
  question: z.string().min(1, "Question cannot be empty."),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    parts: z.array(z.object({text: z.string()})),
  })).optional(),
});

export async function getChatbotResponse(
  input: ChatbotInput
): Promise<{ data?: ChatbotResponse, error?: string }> {
  const validation = ChatbotSchema.safeParse(input);
  if (!validation.success) {
    return { error: validation.error.errors.map(e => e.message).join(', ') };
  }

  try {
    const result = await elementChatbot(validation.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while getting a response.' };
  }
}
