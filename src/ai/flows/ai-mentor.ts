// src/ai/flows/ai-mentor.ts
'use server';
/**
 * @fileOverview This file contains the Genkit flow for generating personalized study schedules.
 *
 * - generatePersonalizedStudySchedules - A function that generates personalized study schedules with break recommendations.
 * - StudyScheduleInput - The input type for the generatePersonalizedStudySchedules function.
 * - StudyScheduleOutput - The return type for the generatePersonalizedStudySchedules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyScheduleInputSchema = z.object({
  learningStyle: z
    .string()
    .describe('The learning style of the student (e.g., visual, auditory, kinesthetic).'),
  progress: z.string().describe('The current progress of the student in the subject.'),
  subject: z.string().describe('The subject for which the study schedule is being generated.'),
  availableTime: z
    .string()
    .describe('The amount of time the student has available for studying.'),
});
export type StudyScheduleInput = z.infer<typeof StudyScheduleInputSchema>;

const StudyScheduleOutputSchema = z.object({
  schedule: z.string().describe('The personalized study schedule with break recommendations.'),
});
export type StudyScheduleOutput = z.infer<typeof StudyScheduleOutputSchema>;

export async function generatePersonalizedStudySchedules(
  input: StudyScheduleInput
): Promise<StudyScheduleOutput> {
  return generatePersonalizedStudySchedulesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedStudySchedulesPrompt',
  input: {schema: StudyScheduleInputSchema},
  output: {schema: StudyScheduleOutputSchema},
  prompt: `You are an AI mentor specializing in creating personalized study schedules for students.

  Based on the student's learning style, progress, subject, and available time, generate a study schedule that optimizes their study time and includes break recommendations.

  Learning Style: {{{learningStyle}}}
  Progress: {{{progress}}}
  Subject: {{{subject}}}
  Available Time: {{{availableTime}}}

  Create a detailed and easy-to-follow study schedule with specific topics, activities, and break times. Suggest resources in the schedule.
  The output should be in markdown format.`,
});

const generatePersonalizedStudySchedulesFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedStudySchedulesFlow',
    inputSchema: StudyScheduleInputSchema,
    outputSchema: StudyScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
