'use server';

/**
 * @fileOverview Stock alert configuration flow using AI to predict future consumption.
 *
 * - configureStockAlert - A function to configure stock alerts based on predicted consumption.
 * - ConfigureStockAlertInput - The input type for the configureStockAlert function.
 * - ConfigureStockAlertOutput - The return type for the configureStockAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConfigureStockAlertInputSchema = z.object({
  itemId: z.string().describe('The ID of the item to configure alerts for.'),
  pastUsageData: z.string().describe('Past usage data of the item in JSON format.'),
  leadTimeDays: z.number().describe('The lead time in days for restocking the item.'),
  desiredSafetyStockLevel: z.number().describe('The desired safety stock level for the item.'),
});
export type ConfigureStockAlertInput = z.infer<typeof ConfigureStockAlertInputSchema>;

const ConfigureStockAlertOutputSchema = z.object({
  alertThreshold: z.number().describe('The calculated alert threshold for low stock.'),
  reasoning: z.string().describe('The reasoning behind the calculated alert threshold.'),
});
export type ConfigureStockAlertOutput = z.infer<typeof ConfigureStockAlertOutputSchema>;

export async function configureStockAlert(input: ConfigureStockAlertInput): Promise<ConfigureStockAlertOutput> {
  return configureStockAlertFlow(input);
}

const predictConsumptionPrompt = ai.definePrompt({
  name: 'predictConsumptionPrompt',
  input: {schema: ConfigureStockAlertInputSchema},
  output: {schema: ConfigureStockAlertOutputSchema},
  prompt: `You are an AI inventory management assistant. Your task is to determine the optimal low stock alert threshold for an item based on its past usage data, lead time, and desired safety stock level.

Given the following information:
- Item ID: {{{itemId}}}
- Past Usage Data: {{{pastUsageData}}}
- Lead Time (days): {{{leadTimeDays}}}
- Desired Safety Stock Level: {{{desiredSafetyStockLevel}}}

Analyze the past usage data to predict future consumption during the lead time. Take into account any trends or seasonality in the data. Calculate an alert threshold that ensures the safety stock level is maintained. Provide a clear reasoning for your calculation.

Output the alert threshold and reasoning in JSON format.`,
});

const configureStockAlertFlow = ai.defineFlow(
  {
    name: 'configureStockAlertFlow',
    inputSchema: ConfigureStockAlertInputSchema,
    outputSchema: ConfigureStockAlertOutputSchema,
  },
  async input => {
    const {output} = await predictConsumptionPrompt(input);
    return output!;
  }
);
