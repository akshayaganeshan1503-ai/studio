"use server";

import { configureStockAlert, ConfigureStockAlertOutput } from "@/ai/flows/stock-alert-configuration";

type FormState = {
  data: ConfigureStockAlertOutput | null;
  error: string | null;
};

export async function configureStockAlertAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const itemId = formData.get("itemId") as string;
  const pastUsageData = formData.get("pastUsageData") as string;
  const leadTimeDays = Number(formData.get("leadTimeDays"));
  const desiredSafetyStockLevel = Number(formData.get("desiredSafetyStockLevel"));

  if (!itemId || !pastUsageData || isNaN(leadTimeDays) || isNaN(desiredSafetyStockLevel)) {
    return { data: null, error: "Invalid input. Please fill all fields correctly." };
  }
  
  // Basic JSON validation
  try {
    JSON.parse(pastUsageData);
  } catch (e) {
    return { data: null, error: "Past usage data is not valid JSON." };
  }

  try {
    const result = await configureStockAlert({
      itemId,
      pastUsageData,
      leadTimeDays,
      desiredSafetyStockLevel,
    });
    return { data: result, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Failed to get a recommendation from the AI. Please try again." };
  }
}
