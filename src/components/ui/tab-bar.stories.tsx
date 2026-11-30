import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { BookOpenIcon, CameraIcon, CompassIcon, HouseIcon, ListChecksIcon, UserIcon } from "lucide-react"

import { TabBar, TabBarItem } from "@/components/ui/tab-bar"

const meta = {
  title: "Components/TabBar",
  component: TabBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
    docs: {
      description: {
        component:
          "The main navigation for a mobile app, fixed to the bottom of the screen. Each item is a link; pass a framework link with `render`, such as `render={<Link href=\"/explore\" />}`. It leaves room for the phone's home indicator.",
      },
    },
  },
  render: (args) => (
    <div className="max-w-(--grid-400)">
      <TabBar aria-label="Main" {...args}>
        <TabBarItem href="#" icon={<HouseIcon />} active>
          Today
        </TabBarItem>
        <TabBarItem href="#" icon={<CompassIcon />}>
          Explore
        </TabBarItem>
        <TabBarItem href="#" icon={<CameraIcon />}>
          Scan
        </TabBarItem>
        <TabBarItem href="#" icon={<ListChecksIcon />}>
          List
        </TabBarItem>
        <TabBarItem href="#" icon={<UserIcon />}>
          Profile
        </TabBarItem>
      </TabBar>
    </div>
  ),
} satisfies Meta<typeof TabBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ThreeItems: Story = {
  render: (args) => (
    <div className="max-w-(--grid-400)">
      <TabBar aria-label="Main" {...args}>
        <TabBarItem href="#" icon={<HouseIcon />} active>
          Home
        </TabBarItem>
        <TabBarItem href="#" icon={<BookOpenIcon />}>
          Library
        </TabBarItem>
        <TabBarItem href="#" icon={<UserIcon />}>
          Account
        </TabBarItem>
      </TabBar>
    </div>
  ),
}
