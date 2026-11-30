import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { CameraIcon } from "lucide-react"

import { UploadArea } from "@/components/ui/upload-area"

const meta = {
  title: "Components/UploadArea",
  component: UploadArea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A large tap target that opens the file picker, or the camera on a phone when `capture` is set. It wraps a real file input, so it works with forms and keyboards. Pass `preview` to show the picked file.",
      },
    },
  },
  args: {
    wrapperClassName: "max-w-(--grid-360)",
    title: "Take or choose a photo",
    hint: "JPG or PNG, up to 10MB.",
    accept: "image/*",
  },
} satisfies Meta<typeof UploadArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Camera: Story = {
  args: {
    icon: <CameraIcon />,
    title: "Photograph a document",
    hint: "Opens the camera on a phone.",
    capture: "environment",
  },
}

export const WithPreview: Story = {
  args: {
    title: "Replace photo",
    preview: (
      <div className="flex h-(--grid-160) w-full items-center justify-center bg-(--color-surface-secondary) text-body-md text-(--color-content-secondary)">
        Your photo
      </div>
    ),
  },
}

export const Disabled: Story = {
  args: { disabled: true, hint: "Sign in to add photos." },
}
