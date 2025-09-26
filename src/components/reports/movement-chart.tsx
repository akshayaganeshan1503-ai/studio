"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { movementData } from "@/lib/data"

const chartConfig = {
  added: {
    label: "Added",
    color: "hsl(var(--chart-2))",
  },
  removed: {
    label: "Removed",
    color: "hsl(var(--destructive))",
  },
} satisfies ChartConfig

export function MovementChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={movementData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="added"
          type="monotone"
          stroke="var(--color-added)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="removed"
          type="monotone"
          stroke="var(--color-removed)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  )
}
