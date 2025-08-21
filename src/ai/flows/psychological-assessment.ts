'use server';

/**
 * @fileOverview A Genkit flow to determine a user's learning style based on a psychological assessment.
 *
 * - determineLearningStyle - A function that takes user profile data and determines their learning style.
 * - LearningStyleAssessmentInput - The input type for the determineLearningStyle function.
 * - LearningStyleAssessmentOutput - The return type for the determineLearningStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const LearningStyleAssessmentInputSchema = z.object({
  age: z.string().describe("The user's age."),
  educationLevel: z.string().describe("The user's current education level."),
  learningGoal: z.string().describe('The primary learning goal of the user.'),
  subjects: z.string().describe('The user\'s favorite and least favorite subjects.'),
  hobbies: z.string().describe('The user\'s hobbies and interests.'),
  studyEnvironment: z.string().describe('The user\'s ideal study environment.'),
});
export type LearningStyleAssessmentInput = z.infer<typeof LearningStyleAssessmentInputSchema>;

export const LearningStyleAssessmentOutputSchema = z.object({
  learningStyle: z
    .enum(['visual', 'auditory', 'kinesthetic', 'reading-writing'])
    .describe('The determined learning style of the user.'),
  justification: z.string().describe('A brief explanation of why this learning style was chosen.'),
});
export type LearningStyleAssessmentOutput = z.infer<typeof LearningStyleAssessmentOutputSchema>;

export async function determineLearningStyle(
  input: LearningStyleAssessmentInput
): Promise<LearningStyleAssessmentOutput> {
  return determineLearningStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'learningStylePrompt',
  input: {schema: LearningStyleAssessmentInputSchema},
  output: {schema: LearningStyleAssessmentOutputSchema},
  prompt: `You are an expert in educational psychology. Analyze the following student profile to determine their primary learning style from the options: visual, auditory, kinesthetic, or reading-writing.

  Student Profile:
  - Age: {{{age}}}
  - Education Level: {{{educationLevel}}}
  - Primary Learning Goal: {{{learningGoal}}}
  - Favorite & Least Favorite Subjects: {{{subjects}}}
  - Hobbies & Interests: {{{hobbies}}}
  - Ideal Study Environment: {{{studyEnvironment}}}

  Based on this information, determine the most likely primary learning style and provide a brief justification for your choice. For example, a student who enjoys building models (hobbies) and science labs (subjects) is likely a kinesthetic learner. Someone who enjoys reading and writing stories is likely a reading-writing learner.`,
});

const determineLearningStyleFlow = ai.defineFlow(
  {
    name: 'determineLearningStyleFlow',
    inputSchema: LearningStyleAssessmentInputSchema,
    outputSchema: LearningStyleAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
