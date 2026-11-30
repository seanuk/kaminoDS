import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Meter } from "@/components/ui/meter"

const meta = {
  title: "Components/Meter",
  component: Meter,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shows how much of a known amount is used, such as storage used against a plan limit. Format the value text before passing it in. Values over `max` fill the bar and stop there.",
      },
    },
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["default", "inverted"] },
    value: { control: { type: "range", min: 0, max: 150 } },
  },
  args: {
    className: "max-w-(--grid-320)",
    label: "Storage",
    valueText: "7.2 / 10 GB",
    value: 72,
    max: 100,
  },
} satisfies Meta<typeof Meter>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Inverted: Story = {
  args: { tone: "inverted" },
  render: (args) => (
    <div className="max-w-(--grid-360) rounded-(--number-radius-sm) bg-(--color-surface-inverted) p-(--number-spacing-md)">
      <Meter {...args} />
    </div>
  ),
}

export const BarOnly: Story = {
  args: { label: undefined, valueText: undefined, "aria-label": "Storage used" },
}

export const Full: Story = {
  args: { label: "Tasks", valueText: "27 / 25", value: 27, max: 25 },
}
