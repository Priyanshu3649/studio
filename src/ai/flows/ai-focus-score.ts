'use server';

/**
 * @fileOverview A flow to calculate an AI Focus Score at the end of a study session.
 *
 * - calculateAiFocusScore - A function that calculates the AI Focus Score.
 * - AiFocusScoreInput - The input type for the calculateAiFocusScore function.
 * - AiFocusScoreOutput - The return type for the calculateAiFocusScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFocusScoreInputSchema = z.object({
  sessionLog: z.string().describe('A log of the study session, including timestamps and activities.'),
  distractionEvents: z.string().describe('A description of distraction events during the session.'),
  selfAssessment: z.string().describe('Student self-assessment of their focus level.'),
});
export type AiFocusScoreInput = z.infer<typeof AiFocusScoreInputSchema>;

const AiFocusScoreOutputSchema = z.object({
  focusScore: z.number().describe('A score between 0 and 100 representing the focus level during the session.'),
  summary: z.string().describe('A summary of the factors that influenced the focus score.'),
  recommendations: z.string().describe('Recommendations for improving focus in future sessions.'),
});
export type AiFocusScoreOutput = z.infer<typeof AiFocusScoreOutputSchema>;

export async function calculateAiFocusScore(input: AiFocusScoreInput): Promise<AiFocusScoreOutput> {
  return calculateAiFocusScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFocusScorePrompt',
  input: {schema: AiFocusScoreInputSchema},
  output: {schema: AiFocusScoreOutputSchema},
  prompt: `You are an AI assistant that calculates a focus score based on a study session log,
  distraction events, and a self-assessment. Provide a focus score between 0 and 100, a summary of
  the factors that influenced the score, and recommendations for improvement.

  Session Log: {{{sessionLog}}}
  Distraction Events: {{{distractionEvents}}}
  Self-Assessment: {{{selfAssessment}}}
  `,
});

const calculateAiFocusScoreFlow = ai.defineFlow(
  {
    name: 'calculateAiFocusScoreFlow',
    inputSchema: AiFocusScoreInputSchema,
    outputSchema: AiFocusScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
