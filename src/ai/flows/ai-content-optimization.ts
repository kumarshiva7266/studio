'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing resume content using AI.
 *
 * The flow takes resume section content as input and suggests improvements to the language
 * for clarity and ATS compatibility.
 *
 * @module src/ai/flows/ai-content-optimization
 *
 * @function optimizeResumeSection - The main function to call to optimize resume section content.
 *
 * @interface OptimizeResumeSectionInput - The input type for the optimizeResumeSection function.
 *
 * @interface OptimizeResumeSectionOutput - The output type for the optimizeResumeSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeResumeSectionInputSchema = z.object({
  sectionContent: z
    .string()
    .describe('The content of the resume section to optimize.'),
  sectionType: z
    .string()
    .describe('The type of resume section (e.g., work experience, education, skills).'),
});

export type OptimizeResumeSectionInput = z.infer<
  typeof OptimizeResumeSectionInputSchema
>;

const OptimizeResumeSectionOutputSchema = z.object({
  optimizedContent: z
    .string()
    .describe('The optimized content of the resume section.'),
  explanation: z
    .string()
    .describe('An explanation of the changes made and why.'),
});

export type OptimizeResumeSectionOutput = z.infer<
  typeof OptimizeResumeSectionOutputSchema
>;

export async function optimizeResumeSection(
  input: OptimizeResumeSectionInput
): Promise<OptimizeResumeSectionOutput> {
  return optimizeResumeSectionFlow(input);
}

const optimizeResumeSectionPrompt = ai.definePrompt({
  name: 'optimizeResumeSectionPrompt',
  input: {schema: OptimizeResumeSectionInputSchema},
  output: {schema: OptimizeResumeSectionOutputSchema},
  prompt: `You are an AI resume optimization expert. Your goal is to improve the given resume section content for clarity and Applicant Tracking System (ATS) compatibility.

  Consider the section type when making suggestions. Focus on using clear, concise language and incorporating relevant keywords.

  Original Content: {{{sectionContent}}}
  Section Type: {{{sectionType}}}

  Provide the optimized content and a brief explanation of the changes you made and why they improve the content for clarity and ATS compatibility. Adhere to the schema descriptions precisely.
`,
});

const optimizeResumeSectionFlow = ai.defineFlow(
  {
    name: 'optimizeResumeSectionFlow',
    inputSchema: OptimizeResumeSectionInputSchema,
    outputSchema: OptimizeResumeSectionOutputSchema,
  },
  async input => {
    const {output} = await optimizeResumeSectionPrompt(input);
    return output!;
  }
);
