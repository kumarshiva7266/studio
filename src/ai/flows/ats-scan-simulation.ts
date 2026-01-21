'use server';

/**
 * @fileOverview This file defines a Genkit flow for simulating an ATS scan and providing feedback.
 *
 * - `simulateAtsScan`: Simulates an ATS scan on the given resume text and returns potential issues and suggestions.
 * - `AtsScanInput`: The input type for the `simulateAtsScan` function.
 * - `AtsScanOutput`: The output type for the `simulateAtsScan` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AtsScanInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be scanned.'),
});
export type AtsScanInput = z.infer<typeof AtsScanInputSchema>;

const AtsScanOutputSchema = z.object({
  issues: z
    .array(z.string())
    .describe('A list of potential issues identified in the resume.'),
  suggestions:
    z.array(z.string()).describe('Suggestions for improving the resume.'),
});
export type AtsScanOutput = z.infer<typeof AtsScanOutputSchema>;

export async function simulateAtsScan(input: AtsScanInput): Promise<AtsScanOutput> {
  return simulateAtsScanFlow(input);
}

const atsScanPrompt = ai.definePrompt({
  name: 'atsScanPrompt',
  input: {schema: AtsScanInputSchema},
  output: {schema: AtsScanOutputSchema},
  prompt: `You are an expert in Applicant Tracking Systems (ATS).
  Your task is to analyze the provided resume text and identify potential issues that might prevent it from being parsed correctly by an ATS, and suggest improvements.

  Resume Text: {{{resumeText}}}

  Identify specific issues related to formatting, keywords, section headers, and any other factors that could negatively impact ATS parsing.
  Provide actionable suggestions for improvement, focusing on how to make the resume more ATS-friendly.
  The response MUST be in JSON format.
  `,
});

const simulateAtsScanFlow = ai.defineFlow(
  {
    name: 'simulateAtsScanFlow',
    inputSchema: AtsScanInputSchema,
    outputSchema: AtsScanOutputSchema,
  },
  async input => {
    const {output} = await atsScanPrompt(input);
    return output!;
  }
);
