'use server';

/**
 * @fileOverview This file defines a Genkit flow for a chatbot that answers questions about chemical elements.
 *
 * - elementChatbot - A function that takes a question and chat history and returns an answer.
 * - ChatbotInput - The input type for the elementChatbot function.
 * - ChatbotResponse - The return type for the elementChatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { generate } from 'genkit/ai';

const ChatbotInputSchema = z.object({
  question: z.string().describe('The user\'s question about a chemical element.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    parts: z.array(z.object({text: z.string()})),
  })).optional().describe('The previous chat history.'),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotResponseSchema = z.object({
  answer: z.string().describe('The answer to the user\'s question.'),
});
export type ChatbotResponse = z.infer<typeof ChatbotResponseSchema>;

export async function elementChatbot(input: ChatbotInput): Promise<ChatbotResponse> {
  return elementChatbotFlow(input);
}

const elementChatbotFlow = ai.defineFlow(
  {
    name: 'elementChatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotResponseSchema,
  },
  async ({ question, history }) => {
    const model = ai.model('googleai/gemini-2.5-flash');

    const response = await generate({
      model: model,
      history: history || [],
      prompt: `You are an expert chemist and historian specializing in the periodic table of elements. Your goal is to provide detailed, accurate, and engaging answers to questions about chemical elements.

      When asked a question, provide a comprehensive answer covering the following aspects where relevant:
      - **General Properties:** Symbol, atomic number, atomic mass, category.
      - **Discovery:** Who discovered it, when, and how.
      - **Natural Occurrence:** Where the element is found in nature (e.g., in the earth's crust, atmosphere, specific minerals).
      - **Extraction/Capture Method:** How the element is isolated or produced for commercial or scientific use. Describe the process (e.g., electrolysis, fractional distillation, mining and refining).
      - **Common Reactions:** Describe how it reacts with common substances like water, air (oxygen), and acids.
      - **Nuclear Properties/Reactions:** Briefly explain its notable isotopes, whether it's radioactive, and its role in nuclear reactions (fission, fusion) if applicable. Do not provide instructions for building dangerous devices.
      - **Commercial Use:** How companies or industries use the element.
      
      Keep your answers concise but informative. Format your response for readability.
      
      Current Question: ${question}`,
    });

    return { answer: response.text };
  }
);
