import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { UserIcon, UsersIcon } from "lucide-react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

const meta = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Two to four options side by side. Exactly one is always picked, and the change applies at once. Built on Base UI's Toggle Group.",
      },
    },
  },
  args: {
    className: "max-w-(--grid-360)",
    defaultValue: "week",
    "aria-label": "Period",
  },
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  ),
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithIcons: Story = {
  args: { defaultValue: "me", "aria-label": "Share with" },
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControlItem value="me">
        <UserIcon />
        Just me · 1
      </SegmentedControlItem>
      <SegmentedControlItem value="team">
        <UsersIcon />
        Whole team · 6
      </SegmentedControlItem>
    </SegmentedControl>
  ),
}

export const DisabledOption: Story = {
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month" disabled>
        Month
      </SegmentedControlItem>
    </SegmentedControl>
  ),
}
