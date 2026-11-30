import type * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Heatmap } from "@/components/ui/heatmap"

// Deterministic pseudo-random numbers, so the stories look the same every load.
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

// Share of kitchen capacity used, by day and hour: busy at lunch and early evening, quieter at weekends.
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const hours = ["9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm"]
const orderRandom = seeded(7)
const capacity = days.map((_, d) =>
  hours.map((_, h) => {
    const lunch = h === 3 || h === 4 ? 40 : 0
    const evening = h >= 8 ? 30 : 0
    const weekend = d >= 5 ? 0.6 : 1
    return Math.round((20 + lunch + evening + orderRandom() * 30) * weekend)
  })
)

const meta = {
  title: "Components/Heatmap",
  component: Heatmap,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A grid of cells shaded by value on the data scale, from `--color-data-scale-0` (none) to `--color-data-scale-5`. More is darker. Three sizes: `lg` is roomy and prints the value in each cell, `default` is a little smaller and shows colour only, and `sm` packs the same grid into small squares for tight spaces, such as a dashboard tile. Label every other row and a few columns in `sm`. Hover any cell for its value. It renders as a table, so screen readers can read every value.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default", "lg"] },
  },
  args: {
    label: "Kitchen capacity used by day and hour",
    rows: days,
    columns: hours,
    values: capacity,
    max: 100,
    formatValue: (value) => `${value}%`,
  },
} satisfies Meta<typeof Heatmap>

export default meta
type Story = StoryObj<typeof meta>

function CapacityCard(args: React.ComponentProps<typeof Heatmap>) {
  return (
    <Card className="w-fit max-w-full min-w-(--grid-320)">
      <CardHeader>
        <CardTitle>Lunch is the busiest hour</CardTitle>
        <CardDescription>
          Kitchen capacity used by day and hour, last 4 weeks
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Heatmap {...args} />
      </CardContent>
    </Card>
  )
}

export const Default: Story = {
  render: (args) => <CapacityCard {...args} />,
}

export const Large: Story = {
  args: { size: "lg" },
  render: (args) => <CapacityCard {...args} />,
}

export const Small: Story = {
  args: {
    size: "sm",
    // Small cells leave room for every other label. The tooltip still names each cell.
    rows: days.map((day, d) => (d % 2 === 0 ? day : "")),
    columns: hours.map((hour, h) => (h % 3 === 0 ? hour : "")),
    cellLabel: (row, column) => `${days[row]}, ${hours[column]}`,
  },
  render: (args) => <CapacityCard {...args} />,
}
