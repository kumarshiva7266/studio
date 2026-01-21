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
  score: z
    .number()
    .describe('A score from 0 to 100 indicating the ATS-friendliness of the resume.'),
  feedback: z.string().describe('Overall feedback on the resume.'),
  issues: z
    .array(
      z.object({
        section: z.string().describe('The resume section with the issue.'),
        issue: z.string().describe('The specific issue found.'),
        suggestion: z.string().describe('A suggestion to fix the issue.'),
      })
    )
    .describe('A list of potential issues identified in the resume.'),
});
export type AtsScanOutput = z.infer<typeof AtsScanOutputSchema>;

export async function simulateAtsScan(
  input: AtsScanInput
): Promise<AtsScanOutput> {
  return simulateAtsScanFlow(input);
}

const atsScanPrompt = ai.definePrompt({
  name: 'atsScanPrompt',
  input: {schema: AtsScanInputSchema},
  output: {schema: AtsScanOutputSchema},
  prompt: `You are an expert in Applicant Tracking Systems (ATS).
  Your task is to analyze the provided resume text.

  Resume Text: {{{resumeText}}}

  Provide an ATS-friendliness score from 0 to 100, where 100 is a perfect score.
  Identify potential issues that might prevent it from being parsed correctly by an ATS, and suggest improvements.
  Provide overall feedback and a list of specific issues with suggestions for each.
  The response MUST be in JSON format adhering to the output schema.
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
