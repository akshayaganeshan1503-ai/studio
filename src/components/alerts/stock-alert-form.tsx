"use client"

import { useFormState, useFormStatus } from "react-dom"
import { configureStockAlertAction } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { items } from "@/lib/data"
import { AlertCircle, Bot, Loader2, Sparkles } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate Threshold
        </Button>
    )
}

export function StockAlertForm() {
    const [state, formAction] = useFormState(configureStockAlertAction, initialState)

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form action={formAction} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="itemId">Item</Label>
                    <Select name="itemId" required>
                        <SelectTrigger id="itemId">
                            <SelectValue placeholder="Select an item" />
                        </SelectTrigger>
                        <SelectContent>
                            {items.map(item => (
                                <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="pastUsageData">Past Usage Data (JSON)</Label>
                    <Textarea 
                        id="pastUsageData" 
                        name="pastUsageData" 
                        placeholder='e.g., [{"month": "Jan", "usage": 50}, {"month": "Feb", "usage": 65}]' 
                        required
                        className="min-h-[120px] font-code"
                    />
                    <p className="text-sm text-muted-foreground">Provide a JSON array of past usage data points.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="leadTimeDays">Lead Time (Days)</Label>
                        <Input id="leadTimeDays" name="leadTimeDays" type="number" placeholder="e.g., 14" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="desiredSafetyStockLevel">Safety Stock Level</Label>
                        <Input id="desiredSafetyStockLevel" name="desiredSafetyStockLevel" type="number" placeholder="e.g., 20" required />
                    </div>
                </div>

                <SubmitButton />
            </form>

            <div className="flex items-center justify-center">
                {state.error && (
                     <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{state.error}</AlertDescription>
                    </Alert>
                )}
                {!state.data && !state.error && (
                    <div className="text-center text-muted-foreground">
                        <Bot className="mx-auto h-12 w-12" />
                        <p className="mt-2">AI-generated results will appear here.</p>
                    </div>
                )}
                {state.data && (
                    <Card className="bg-secondary w-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Sparkles className="text-primary" />
                                Recommended Alert Threshold
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Set alert when stock drops to:</p>
                                <p className="text-5xl font-bold text-primary">{state.data.alertThreshold}</p>
                            </div>
                             <Alert>
                                <Bot className="h-4 w-4" />
                                <AlertTitle>Reasoning</AlertTitle>
                                <AlertDescription>
                                    {state.data.reasoning}
                                </AlertDescription>
                            </Alert>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}
